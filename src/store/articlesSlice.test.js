import { describe, expect, it } from 'vitest'

import articlesReducer, {
  fetchArticles,
  makeArticleFavorite,
  selectArticles,
  setPage
} from './articlesSlice'

const article = {
  slug: 'testing-redux-state',
  title: 'Testing Redux state',
  description: 'A focused reducer test',
  favoritesCount: 2,
  favorited: false
}

describe('articlesSlice', () => {
  it('starts with the first page and an empty normalized collection', () => {
    const state = articlesReducer(undefined, { type: 'articles/init' })

    expect(state.page).toBe(1)
    expect(state.ids).toEqual([])
    expect(state.entities).toEqual({})
    expect(state.status).toBeNull()
  })

  it('updates the selected page', () => {
    const state = articlesReducer(undefined, setPage({ page: 3 }))

    expect(state.page).toBe(3)
  })

  it('normalizes a successful article-list response', () => {
    const action = fetchArticles.fulfilled(
      { articles: [article], articlesCount: 1 },
      'request-id',
      0
    )
    const state = articlesReducer(undefined, action)

    expect(state.status).toBe('resolved')
    expect(state.articlesCount).toBe(1)
    expect(selectArticles({ articles: state })).toEqual([article])
  })

  it('records request failures for the interface', () => {
    const state = articlesReducer(undefined, {
      type: fetchArticles.rejected.type,
      payload: 'Network request failed'
    })

    expect(state.status).toBe('rejected')
    expect(state.error).toBe('Network request failed')
  })

  it('replaces a favorited article in the normalized collection', () => {
    const loadedState = articlesReducer(
      undefined,
      fetchArticles.fulfilled(
        { articles: [article], articlesCount: 1 },
        'request-id',
        0
      )
    )
    const favoritedArticle = {
      ...article,
      favoritesCount: 3,
      favorited: true
    }

    const state = articlesReducer(
      loadedState,
      makeArticleFavorite(favoritedArticle)
    )

    expect(state.entities[article.slug]).toEqual(favoritedArticle)
  })
})
