export type NativeMacosRewritePhase =
  | 'phase_1_web_renderer_bridge'
  | 'phase_2_priority_native_surfaces'
  | 'phase_3_advanced_native_surfaces'

export type NativeMacosParityTier = 'required' | 'deferred'

export type NativeMacosV1FeatureId =
  | 'workspace_worktree'
  | 'terminal'
  | 'editor'
  | 'agent_orchestration'
  | 'review'
  | 'ssh'
  | 'web_client_pairing'

export type NativeMacosV1Feature = {
  id: NativeMacosV1FeatureId
  parityTier: NativeMacosParityTier
  targetPhase: NativeMacosRewritePhase
  summary: string
}

export const NATIVE_MACOS_V1_FEATURES = [
  {
    id: 'workspace_worktree',
    parityTier: 'required',
    targetPhase: 'phase_2_priority_native_surfaces',
    summary: 'Workspace shell, worktree lifecycle, and repo context navigation.'
  },
  {
    id: 'terminal',
    parityTier: 'required',
    targetPhase: 'phase_2_priority_native_surfaces',
    summary: 'Terminal tabs/splits with durable session continuity.'
  },
  {
    id: 'editor',
    parityTier: 'required',
    targetPhase: 'phase_2_priority_native_surfaces',
    summary: 'File editing and diff workflows via compatible bridge-first path.'
  },
  {
    id: 'agent_orchestration',
    parityTier: 'required',
    targetPhase: 'phase_2_priority_native_surfaces',
    summary: 'Agent launch, lifecycle tracking, and follow-up interaction flows.'
  },
  {
    id: 'review',
    parityTier: 'deferred',
    targetPhase: 'phase_3_advanced_native_surfaces',
    summary: 'PR/issues/review panels after core workspace parity is stable.'
  },
  {
    id: 'ssh',
    parityTier: 'required',
    targetPhase: 'phase_2_priority_native_surfaces',
    summary: 'Remote workspace/terminal flows that preserve host execution boundaries.'
  },
  {
    id: 'web_client_pairing',
    parityTier: 'deferred',
    targetPhase: 'phase_3_advanced_native_surfaces',
    summary: 'Pairing and control from the web client once core desktop parity is stable.'
  }
] as const satisfies readonly NativeMacosV1Feature[]

export type NativeMacosBaselineMetricId =
  | 'startup_time'
  | 'idle_cpu'
  | 'memory_footprint'
  | 'crash_rate'

export type NativeMacosBaselineMetric = {
  id: NativeMacosBaselineMetricId
  captureMode: 'benchmark' | 'telemetry'
  command: string | null
  evidence: string
}

export const NATIVE_MACOS_BASELINE_METRICS = [
  {
    id: 'startup_time',
    captureMode: 'benchmark',
    command: 'pnpm run bench:startup',
    evidence: 'tests/tools/benchmarks/results/startup-*.json'
  },
  {
    id: 'idle_cpu',
    captureMode: 'benchmark',
    command: 'pnpm run bench:idle-cpu',
    evidence: 'tests/tools/benchmarks/results/idle-cpu-*.json'
  },
  {
    id: 'memory_footprint',
    captureMode: 'benchmark',
    command: 'pnpm run bench:main-thread-jank',
    evidence: 'tests/tools/benchmarks/results/main-thread-jank-*.json'
  },
  {
    id: 'crash_rate',
    captureMode: 'telemetry',
    command: null,
    evidence: 'src/main/telemetry/client.ts crash + launch telemetry events'
  }
] as const satisfies readonly NativeMacosBaselineMetric[]

export type NativeMacosDecisionId =
  | 'native_ui_stack'
  | 'runtime_backend_boundary'
  | 'v1_feature_priority'

export type NativeMacosOpenDecision = {
  id: NativeMacosDecisionId
  question: string
  options: readonly string[]
}

export const NATIVE_MACOS_OPEN_DECISIONS = [
  {
    id: 'native_ui_stack',
    question: 'What native UI stack should own the long-term desktop shell?',
    options: ['swiftui_only', 'swiftui_appkit_hybrid']
  },
  {
    id: 'runtime_backend_boundary',
    question: 'Should runtime logic stay in Node sidecar or be ported incrementally to Swift?',
    options: ['node_sidecar_primary', 'incremental_swift_port']
  },
  {
    id: 'v1_feature_priority',
    question: 'Which deferred surfaces graduate into day-1 parity after alpha evidence?',
    options: ['review_first', 'web_pairing_first', 'ship_required_only']
  }
] as const satisfies readonly NativeMacosOpenDecision[]

export function listNativeMacosV1FeaturesByTier(
  parityTier: NativeMacosParityTier
): NativeMacosV1FeatureId[] {
  return NATIVE_MACOS_V1_FEATURES.filter((feature) => feature.parityTier === parityTier).map(
    (feature) => feature.id
  )
}
