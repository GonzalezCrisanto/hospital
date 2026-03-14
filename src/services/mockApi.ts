import { dashboardStats } from '../mock/data'

const delay = async (ms = 250) => new Promise((resolve) => setTimeout(resolve, ms))

export const mockApi = {
  async getDashboardStats() {
    await delay()
    return dashboardStats
  },
}
