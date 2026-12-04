// @ts-check
import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';
import { satteri } from '@astrojs/markdown-satteri';

// Sidebar groups, mirroring the old site's src/docs/nav.ts.
const group = (label, zh, slugs) => ({ label, translations: { 'zh-CN': zh }, items: slugs });

export default defineConfig({
	site: 'https://docs.exoticrouter.com',
	trailingSlash: 'always',
	// `## Heading {#id}` keeps the old site's anchors (/models/#list) in both languages.
	markdown: { processor: satteri({ features: { headingAttributes: true } }) },
	integrations: [
		starlight({
			title: { en: 'ExoticRouter Docs', 'zh-CN': 'ExoticRouter 文档' },
			logo: { src: './src/assets/logo.svg', alt: 'ExoticRouter' },
			social: [{ icon: 'github', label: 'GitHub', href: 'https://github.com/exotic-router/exotic-docs' }],
			editLink: { baseUrl: 'https://github.com/exotic-router/exotic-docs/edit/main/' },
			defaultLocale: 'root',
			locales: {
				root: { label: 'English', lang: 'en' },
				zh: { label: '简体中文', lang: 'zh-CN' },
			},
			customCss: ['@fontsource-variable/inter', '@fontsource-variable/geist-mono', './src/styles/custom.css'],
			expressiveCode: { themes: ['github-light'], useStarlightDarkModeSwitch: false },
			components: {
				Header: './src/components/Header.astro',
				ThemeProvider: './src/components/ThemeProvider.astro',
				ThemeSelect: './src/components/SiteLink.astro',
			},
			sidebar: [
				group('Get started', '开始使用', ['', 'quickstart', 'authentication', 'models']),
				group('API reference', 'API 参考', [
					'endpoints', 'chat-completions', 'messages', 'responses', 'gemini',
					'embeddings', 'images', 'videos', 'audio',
				]),
				group('SDKs', 'SDK', ['openai-sdk', 'anthropic-sdk', 'gemini-sdk']),
				group('Account and limits', '账号与限制', ['billing', 'rate-limits', 'errors']),
				group('Integrations', '集成', ['integrations']),
			],
		}),
	],
});
