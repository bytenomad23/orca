import { describe, expect, it } from 'vitest'
import {
  NATIVE_MACOS_V1_DEFERRED_PRELOAD_NAMESPACES,
  NATIVE_MACOS_V1_PRELOAD_NAMESPACES_BY_FEATURE,
  NATIVE_MACOS_V1_REQUIRED_PRELOAD_NAMESPACES,
  NATIVE_MACOS_V1_RPC_SCHEMA_VERSION,
  listNativeMacosV1PreloadNamespaces
} from './macos-native-v1-rpc-surface'
import {
  listNativeMacosV1FeaturesByTier,
  type NativeMacosV1FeatureId
} from './macos-native-rewrite-catalog'

describe('macOS native v1 RPC surface', () => {
  it('pins an explicit schema version', () => {
    expect(NATIVE_MACOS_V1_RPC_SCHEMA_VERSION).toBe(1)
  })

  it('keeps required and deferred preload namespaces disjoint', () => {
    const required = new Set(NATIVE_MACOS_V1_REQUIRED_PRELOAD_NAMESPACES)
    const shared = NATIVE_MACOS_V1_DEFERRED_PRELOAD_NAMESPACES.filter((namespace) =>
      required.has(namespace)
    )
    expect(shared).toEqual([])
  })

  it('maps every v1 feature to at least one preload namespace', () => {
    const expectedFeatures = [
      ...listNativeMacosV1FeaturesByTier('required'),
      ...listNativeMacosV1FeaturesByTier('deferred')
    ] as NativeMacosV1FeatureId[]
    expect(Object.keys(NATIVE_MACOS_V1_PRELOAD_NAMESPACES_BY_FEATURE).sort()).toEqual(
      expectedFeatures.sort()
    )
    for (const featureId of expectedFeatures) {
      expect(NATIVE_MACOS_V1_PRELOAD_NAMESPACES_BY_FEATURE[featureId].length).toBeGreaterThan(0)
    }
  })

  it('exposes the combined namespace list for host bootstrap wiring', () => {
    expect(listNativeMacosV1PreloadNamespaces()).toEqual([
      'repos',
      'worktrees',
      'pty',
      'fs',
      'git',
      'runtime',
      'agentStatus',
      'ssh',
      'gh',
      'hostedReview',
      'gl',
      'bitbucket',
      'runtimeEnvironments',
      'mobile'
    ])
  })
})
