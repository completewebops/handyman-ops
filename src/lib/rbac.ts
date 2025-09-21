import type { Role } from '@prisma/client'

export function can(role: Role, action: string): boolean {
  if (role === 'ADMIN') return true
  const matrix: Record<Role, string[]> = {
    ADMIN: [],
    DISPATCH: ['lead:read','lead:create','lead:update','customer:read','customer:create'],
    TECH: ['lead:read','customer:read'],
    ACCOUNTING: ['invoice:read','invoice:update']
  } as any
  return matrix[role]?.includes(action) ?? false
}
