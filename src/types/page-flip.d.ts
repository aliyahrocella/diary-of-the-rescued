declare module 'page-flip/dist/js/page-flip.module.js' {
  class PageFlip {
    constructor(parent: HTMLElement, settings: Record<string, unknown>)
    loadFromHTML(items: NodeListOf<HTMLElement> | HTMLElement[]): void
    flip(page: number, corner?: 'top' | 'bottom'): void
    on(event: string, callback: (event: { data: number | string }) => void): void
    destroy(): void
  }
  export { PageFlip }
}
