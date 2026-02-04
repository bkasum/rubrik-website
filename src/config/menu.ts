type MenuItemType = {
    title: string
    url?: string
    children?: { title: string; url: string }[]
}
type MenuType = MenuItemType[]

export const mainMenu: MenuType = [
    {
        title: 'Sample Pages',
        children: [
            { title: 'Home', url: '/' },
            { title: 'Error', url: '/404' },
        ],
    },
    {
        title: 'Design System',
        children: [
            { title: 'Design Tokens', url: '/tokens' },
            { title: 'Components', url: '/components' },
        ],
    },
]
