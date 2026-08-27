import { describe, expect, it } from 'vitest'
import {
  NATIVE_MACOS_BASELINE_METRICS,
  NATIVE_MACOS_OPEN_DECISIONS,
  NATIVE_MACOS_V1_FEATURES,
  listNativeMacosV1FeaturesByTier,
  type NativeMacosV1FeatureId
} from './macos-native-rewrite-catalog'

describe('macOS native rewrite catalog', () => {
  it('locks the v1 scope features from the rewrite plan', () => {
    const expectedFeatureIds: NativeMacosV1FeatureId[] = [
      'workspace_worktree',
      'terminal',
      'editor',
      'agent_orchestration',
      'review',
      'ssh',
      'web_client_pairing'
    ]
    expect(NATIVE_MACOS_V1_FEATURES.map((feature) => feature.id)).toEqual(expectedFeatureIds)
  })

  it('keeps required and deferred partitions explicit', () => {
    expect(listNativeMacosV1FeaturesByTier('required')).toEqual([
      'workspace_worktree',
      'terminal',
      'editor',
      'agent_orchestration',
      'ssh'
    ])
    expect(listNativeMacosV1FeaturesByTier('deferred')).toEqual(['review', 'web_client_pairing'])
  })

  it('tracks the baseline metrics needed for parity decisions', () => {
    expect(NATIVE_MACOS_BASELINE_METRICS.map((metric) => metric.id)).toEqual([
      'startup_time',
      'idle_cpu',
      'memory_footprint',
      'crash_rate'
    ])
    expect(NATIVE_MACOS_BASELINE_METRICS.find((metric) => metric.id === 'crash_rate')).toEqual({
      id: 'crash_rate',
      captureMode: 'telemetry',
      command: null,
      evidence: 'src/main/telemetry/client.ts crash + launch telemetry events'
    })
  })

  it('records the mandatory architecture decisions', () => {
    expect(NATIVE_MACOS_OPEN_DECISIONS.map((decision) => decision.id)).toEqual([
      'native_ui_stack',
      'runtime_backend_boundary',
      'v1_feature_priority'
    ])
  })
})
