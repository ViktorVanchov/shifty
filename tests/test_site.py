"""Browser regression checks. Run: python -m unittest discover -s tests -v."""
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from threading import Thread
import os
import unittest

from playwright.sync_api import sync_playwright, expect

ROOT = Path(__file__).resolve().parents[1]
FORMS = {
    'restaurant': 'https://docs.google.com/forms/d/e/1FAIpQLScEsGwiaidlW6ssQD9U8W-ZSjvSAWtsUe7pqnlDy83h7VGZtA/viewform',
    'worker': 'https://docs.google.com/forms/d/e/1FAIpQLSdQGiOCe9RKKtcC9vXxKK1IcR6lAVI4xkNzAB9gKSYt1vfeyg/viewform',
}


class QuietHandler(SimpleHTTPRequestHandler):
    def log_message(self, *_):
        pass


class SiteTests(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.server = ThreadingHTTPServer(('127.0.0.1', 0), partial(QuietHandler, directory=str(ROOT)))
        cls.thread = Thread(target=cls.server.serve_forever, daemon=True)
        cls.thread.start()
        cls.url = f'http://127.0.0.1:{cls.server.server_port}'
        cls.playwright = sync_playwright().start()
        options = {'headless': True}
        if executable := os.environ.get('PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH'):
            options['executable_path'] = executable
        cls.browser = cls.playwright.chromium.launch(**options)

    @classmethod
    def tearDownClass(cls):
        cls.browser.close()
        cls.playwright.stop()
        cls.server.shutdown()
        cls.server.server_close()
        cls.thread.join()

    def setUp(self):
        self.context = self.browser.new_context(locale='en-US', viewport={'width': 1440, 'height': 1000}, reduced_motion='reduce', color_scheme='light')
        self.page = self.context.new_page()
        self.errors = []
        self.page.on('pageerror', lambda error: self.errors.append(str(error)))
        self.page.goto(self.url)

    def tearDown(self):
        self.context.close()
        self.assertEqual([], self.errors)

    def test_role_buttons_stay_on_site_until_explicit_form_action(self):
        for role, target in [('restaurant', 'restaurants'), ('worker', 'workers')]:
            with self.subTest(role=role):
                self.page.goto(self.url)
                self.page.locator(f'.hero-actions a[href="#{target}"]').click()
                self.assertEqual(f'{self.url}/#{target}', self.page.url)
                expect(self.page.locator(f'#{target}')).to_be_focused()
                action = self.page.locator(f'a[data-registration="{role}"]')
                self.assertIn('waitlist', action.inner_text())
                note = self.page.locator('#' + action.get_attribute('aria-describedby'))
                self.assertIn('Google Forms', note.inner_text())
                self.assertIn('Macedonian', note.inner_text())
                self.page.route('https://docs.google.com/**', lambda route: route.fulfill(body='<title>Waitlist destination</title>'))
                action.click()
                self.page.wait_for_url(FORMS[role])
        self.assertEqual(len(FORMS), 2)

    def test_system_theme_and_explicit_preference(self):
        expect(self.page.locator('html')).to_have_attribute('data-theme', 'light')
        self.page.emulate_media(color_scheme='dark')
        expect(self.page.locator('html')).to_have_attribute('data-theme', 'dark')
        self.page.locator('#theme-choice').select_option('light')
        expect(self.page.locator('html')).to_have_attribute('data-theme', 'light')
        self.page.reload()
        expect(self.page.locator('html')).to_have_attribute('data-theme', 'light')
        expect(self.page.locator('#theme-choice')).to_have_value('light')
        self.page.locator('[data-language="mk"]').click()
        expect(self.page.locator('#theme-choice')).to_have_value('light')
        self.page.locator('#theme-choice').select_option('system')
        expect(self.page.locator('html')).to_have_attribute('data-theme', 'dark')
        self.page.emulate_media(color_scheme='light')
        expect(self.page.locator('html')).to_have_attribute('data-theme', 'light')

    def test_theme_syncs_between_tabs(self):
        second = self.context.new_page()
        second.goto(self.url)
        self.page.locator('#theme-choice').select_option('dark')
        expect(second.locator('html')).to_have_attribute('data-theme', 'dark')
        second.evaluate('localStorage.clear()')
        expect(self.page.locator('#theme-choice')).to_have_value('system')
        expect(self.page.locator('html')).to_have_attribute('data-theme', 'light')

    def test_responsive_both_languages_and_themes(self):
        for language in ['en', 'mk']:
            self.page.locator(f'[data-language="{language}"]').click()
            for theme in ['light', 'dark']:
                self.page.locator('#theme-choice').select_option(theme)
                for width in [320, 768, 1024, 1440]:
                    with self.subTest(language=language, theme=theme, width=width):
                        self.page.set_viewport_size({'width': width, 'height': 1000})
                        self.assertTrue(self.page.evaluate('document.documentElement.scrollWidth <= innerWidth'))
                        self.assertTrue(self.page.locator('.button, [data-language], select, nav a, summary').evaluate_all('(els) => els.every(e => e.getBoundingClientRect().height >= 44)'))
                        self.assertTrue(self.page.locator('[data-i18n]').evaluate_all('(els) => els.every(e => e.textContent.trim() && !e.textContent.includes("undefined"))'))
                self.page.set_viewport_size({'width': 720, 'height': 500})
                self.page.evaluate('document.documentElement.style.fontSize="200%"')
                self.assertTrue(self.page.evaluate('document.documentElement.scrollWidth <= innerWidth'))
                self.page.evaluate('document.documentElement.style.fontSize=""')
        self.page.reload()
        expect(self.page.locator('html')).to_have_attribute('lang', 'mk')
        expect(self.page.locator('html')).to_have_attribute('data-theme', 'dark')

    def test_keyboard_faq_and_reduced_motion(self):
        self.page.keyboard.press('Tab')
        expect(self.page.locator('.skip-link')).to_be_focused()
        self.page.keyboard.press('Enter')
        expect(self.page.locator('main')).to_be_focused()
        summary = self.page.locator('summary').first
        summary.focus()
        self.page.keyboard.press('Enter')
        self.assertIsNotNone(self.page.locator('details').first.get_attribute('open'))
        self.page.keyboard.press('Enter')
        self.assertIsNone(self.page.locator('details').first.get_attribute('open'))
        self.assertEqual('auto', self.page.evaluate('getComputedStyle(document.documentElement).scrollBehavior'))
        self.page.locator('.hero-actions .button').first.hover()
        self.assertEqual('none', self.page.locator('.hero-actions .button').first.evaluate('(e) => getComputedStyle(e).transform'))

    def test_storage_blocking_does_not_break_preferences(self):
        context = self.browser.new_context(locale='mk-MK', color_scheme='dark')
        context.add_init_script('Object.defineProperty(window,"localStorage", {get() {throw new Error("Storage blocked")}})')
        page = context.new_page()
        page.goto(self.url)
        expect(page.locator('html')).to_have_attribute('lang', 'mk')
        expect(page.locator('html')).to_have_attribute('data-theme', 'dark')
        page.locator('[data-language="en"]').click()
        page.locator('#theme-choice').select_option('light')
        expect(page.locator('html')).to_have_attribute('lang', 'en')
        expect(page.locator('html')).to_have_attribute('data-theme', 'light')
        context.close()

    def test_without_javascript_content_and_system_dark_theme_work(self):
        context = self.browser.new_context(java_script_enabled=False, color_scheme='dark', reduced_motion='reduce')
        page = context.new_page()
        page.goto(self.url)
        expect(page.locator('html')).to_have_attribute('lang', 'en')
        expect(page.locator('.theme-control')).to_be_hidden()
        expect(page.locator('body')).to_have_css('background-color', 'rgb(23, 18, 31)')
        self.assertEqual(2, page.locator('a[data-registration]').count())
        page.locator('.hero-actions a[href="#workers"]').click()
        self.assertTrue(page.url.endswith('#workers'))
        page.locator('summary').first.click()
        self.assertIsNotNone(page.locator('details').first.get_attribute('open'))
        context.close()


if __name__ == '__main__':
    unittest.main()
