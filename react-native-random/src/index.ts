// TODO: Export all HybridObjects here for the user

import { NitroModules } from 'react-native-nitro-modules'
import type { Random as Rnd } from './specs/Random.nitro'

export const Random = NitroModules.createHybridObject<Rnd>('Random')
