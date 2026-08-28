import type { PreloadApi } from '../preload/api-types'
import type { NativeMacosV1FeatureId } from './macos-native-rewrite-catalog'

type PreloadNamespace = keyof PreloadApi

export const NATIVE_MACOS_V1_RPC_SCHEMA_VERSION = 1 as const

export const NATIVE_MACOS_V1_REQUIRED_PRELOAD_NAMESPACES = [
  'repos',
  'worktrees',
  'pty',
  'fs',
  'git',
  'runtime',
  'agentStatus',
  'ssh'
] as const satisfies readonly PreloadNamespace[]

export const NATIVE_MACOS_V1_DEFERRED_PRELOAD_NAMESPACES = [
  'gh',
  'hostedReview',
  'gl',
  'bitbucket',
  'runtimeEnvironments',
  'mobile'
] as const satisfies readonly PreloadNamespace[]

export const NATIVE_MACOS_V1_PRELOAD_NAMESPACES_BY_FEATURE = {
  workspace_worktree: ['repos', 'worktrees', 'runtime'],
  terminal: ['pty', 'runtime'],
  editor: ['fs', 'git', 'runtime'],
  agent_orchestration: ['runtime', 'agentStatus'],
  review: ['gh', 'hostedReview', 'gl', 'bitbucket'],
  ssh: ['ssh', 'runtime'],
  web_client_pairing: ['runtimeEnvironments', 'mobile', 'runtime']
} as const satisfies Record<NativeMacosV1FeatureId, readonly PreloadNamespace[]>

export function listNativeMacosV1PreloadNamespaces(): PreloadNamespace[] {
  return [
    ...NATIVE_MACOS_V1_REQUIRED_PRELOAD_NAMESPACES,
    ...NATIVE_MACOS_V1_DEFERRED_PRELOAD_NAMESPACES
  ]
}
