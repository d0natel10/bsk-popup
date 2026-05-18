import type { ApiResponse, NewsItem } from '~/types/news'

export function useNewsApi() {
	const config = useRuntimeConfig()
	const baseUrl = 'https://bsk-admin-test.testers-site.ru/api'

	const fetchNews = async (slug: string): Promise<NewsItem | null> => {
		try {
			const response = await $fetch<ApiResponse>(`${baseUrl}/news/${slug}`)
      
			if (response.status === 'success' && response.data?.result) {
				return response.data.result
			}
      
			return null
		} catch (error) {
			console.error('Error fetching news:', error)
			return null
		}
	}

	return {
		fetchNews
	}
}
