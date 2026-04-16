import { requireAuth } from "/src/services/auth"

export async function authLoader() {
  // On attend que requireAuth vérifie la session auprès de NestJS
  // Si l'utilisateur n'est pas connecté, requireAuth jettera (throw) une redirection
  return await requireAuth()
}