import { getHostVans } from "/src/services/api"
import { requireAuth } from "/src/services/auth"

export async function hostDashboardLoader() {
  // ÉTAPE 1 : Le garde vérifie l'accès
  const user = await requireAuth()

  // ÉTAPE 2 : On ne récupère les données privées QUE si l'étape 1 a réussi
  return {
    vans: await getHostVans(user.id),
    user: user
  }
  
//   const vans = getHostVans(user.id)
//   return { vans, user }
} 