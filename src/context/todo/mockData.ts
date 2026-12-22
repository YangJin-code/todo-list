import type { Todo } from "../../type"
export const mockData:Todo[] = [
    {
        id: 0,
        isDone: false,
        content: "카페인 에너지음료",
        date: new Date().getTime()
    },
    {
        id: 1,
        isDone: false,
        content: "타우린 에너지음료",
        date: new Date().getTime()
    },
    {
        id: 2,
        isDone: false,
        content: "아르기닌 에너지음료",
        date: new Date().getTime()
    }
]
