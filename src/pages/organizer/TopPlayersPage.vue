<template>
  <q-page>
    <div class="app-page app-page--console">
      <div class="text-caption text-grey-7 q-mb-sm">
        Players ranked by how many of your sessions they came to. Hide anyone who shouldn't be ranked — like you or your hosts.
      </div>

      <!-- Date range -->
      <div class="play-card q-pa-md q-mb-md">
        <div class="row q-gutter-xs q-mb-sm">
          <q-chip
            v-for="r in presets"
            :key="r.key"
            clickable
            :outline="preset !== r.key"
            :color="preset === r.key ? 'primary' : 'grey-7'"
            :text-color="preset === r.key ? 'white' : 'grey-8'"
            @click="choose(r)"
          >{{ r.label }}</q-chip>
          <q-chip
            clickable
            :outline="preset !== 'custom'"
            :color="preset === 'custom' ? 'primary' : 'grey-7'"
            :text-color="preset === 'custom' ? 'white' : 'grey-8'"
            @click="preset = 'custom'"
          >Custom</q-chip>
        </div>
        <div v-if="preset === 'custom'" class="row q-col-gutter-sm q-mb-sm">
          <div class="col-6"><q-input v-model="from" type="date" outlined dense label="From" @update:model-value="load" /></div>
          <div class="col-6"><q-input v-model="to" type="date" outlined dense label="To" @update:model-value="load" /></div>
        </div>
        <q-select
          v-if="businessOptions.length > 2"
          v-model="businessId"
          :options="businessOptions"
          emit-value
          map-options
          outlined
          dense
          label="Venue"
          @update:model-value="load"
        />
      </div>

      <SkeletonList v-if="loading && !report" :rows="5" />

      <div v-else-if="error" class="play-card empty-state">
        <div class="empty-state-title">Couldn't load the report</div>
        <div class="text-caption q-mb-md">{{ error }}</div>
        <q-btn outline color="primary" no-caps label="Try again" @click="load" />
      </div>

      <template v-else-if="report">
        <div class="row items-center q-mb-sm" style="gap: 8px">
          <div class="text-caption text-grey-7 col">
            {{ report.sessions_count }} {{ report.sessions_count === 1 ? 'session' : 'sessions' }} · {{ ranked.length }} ranked
            <template v-if="hiddenRows.length"> · {{ hiddenRows.length }} hidden</template>
          </div>
          <q-btn v-if="ranked.length" flat dense no-caps color="primary" icon="eva-copy-outline" label="Copy top 10" @click="copy" />
        </div>

        <div v-if="!ranked.length" class="play-card empty-state">
          <span class="empty-state-icon"><q-icon name="eva-people-outline" size="28px" /></span>
          <div class="empty-state-title">No players in this range</div>
          <div class="text-caption">Players count once they check in or play in one of your sessions.</div>
        </div>

        <div v-else class="play-card q-pa-none">
          <div v-for="p in ranked" :key="p.key" class="list-row top-row">
            <div class="top-rank" :class="p.rank <= 3 ? `top-rank--${p.rank}` : ''">{{ p.rank }}</div>
            <div class="col" style="min-width: 0">
              <div class="text-weight-bold ellipsis">
                {{ p.display_name }}
                <span v-if="p.key === report.me_key" class="you-tag q-ml-xs">You</span>
              </div>
              <div class="text-caption text-grey-7 tnum">
                {{ p.games_played }} {{ p.games_played === 1 ? 'game' : 'games' }} · {{ p.wins }}–{{ p.losses }} · last {{ shortDate(p.last_date) }}
              </div>
            </div>
            <div class="text-right q-mr-xs">
              <div class="top-count tnum">{{ p.sessions_attended }}</div>
              <div class="text-caption text-grey-7">{{ p.sessions_attended === 1 ? 'session' : 'sessions' }}</div>
            </div>
            <q-btn flat round dense icon="eva-eye-off-outline" color="grey-7" :aria-label="`Hide ${p.display_name} from the ranking`" @click="hide(p)">
              <q-tooltip>Hide from the ranking</q-tooltip>
            </q-btn>
          </div>
        </div>

        <!-- Hidden: still listed so the organizer can bring them back. -->
        <template v-if="hiddenRows.length">
          <span class="section-label">Hidden from the ranking</span>
          <div class="play-card q-pa-none">
            <div v-for="p in hiddenRows" :key="p.key" class="list-row">
              <div class="col" style="min-width: 0">
                <div class="ellipsis">
                  {{ p.display_name }}
                  <span v-if="p.key === report.me_key" class="you-tag q-ml-xs">You</span>
                </div>
                <div class="text-caption text-grey-7 tnum">{{ p.sessions_attended }} {{ p.sessions_attended === 1 ? 'session' : 'sessions' }}</div>
              </div>
              <q-btn flat dense no-caps color="primary" icon="eva-eye-outline" label="Show" @click="show(p)" />
            </div>
          </div>
        </template>
      </template>
    </div>
  </q-page>
</template>

<script setup>
import { computed, onMounted, ref } from 'vue'
import { useQuasar } from 'quasar'
import SkeletonList from 'src/components/SkeletonList.vue'
import { getOrganizerContext, getTopPlayers } from 'src/api/openPlay'
import { useAuthStore } from 'src/stores/auth'
import { loadHidden, rangePresets, rankPlayers, saveHidden, shareText } from 'src/utils/topPlayers'

const $q = useQuasar()
const auth = useAuthStore()
const userId = computed(() => auth.user?.id)

const presets = rangePresets()
const preset = ref('this_month')
const from = ref(presets[0].from)
const to = ref(presets[0].to)
const businessId = ref(null)
const businessOptions = ref([{ value: null, label: 'All my sessions' }])

const report = ref(null)
const loading = ref(false)
const error = ref('')

const hidden = ref(loadHidden(userId.value))
const ranked = computed(() => rankPlayers(report.value?.players || [], hidden.value.keys))
const hiddenRows = computed(() => (report.value?.players || []).filter((p) => hidden.value.keys.has(p.key)))

function choose(r) {
  preset.value = r.key
  from.value = r.from
  to.value = r.to
  load()
}

async function load() {
  if (!from.value || !to.value) return
  loading.value = true
  error.value = ''
  try {
    report.value = await getTopPlayers({ from: from.value, to: to.value, business_id: businessId.value || undefined })
    // Organizers usually play too: hide them by default, until they choose.
    const me = report.value.me_key
    if (!hidden.value.meDecided && report.value.players.some((p) => p.key === me)) {
      hidden.value.keys.add(me)
      hidden.value = { ...hidden.value, meDecided: true }
      saveHidden(userId.value, hidden.value)
    }
  } catch (e) {
    error.value = e?.response?.data?.message || 'Check your connection and try again.'
  } finally {
    loading.value = false
  }
}

function update(key, hide) {
  const keys = new Set(hidden.value.keys)
  hide ? keys.add(key) : keys.delete(key)
  hidden.value = { keys, meDecided: hidden.value.meDecided || key === report.value?.me_key }
  saveHidden(userId.value, hidden.value)
}
const hide = (p) => update(p.key, true)
const show = (p) => update(p.key, false)

async function copy() {
  try {
    await navigator.clipboard.writeText(shareText(ranked.value, { from: report.value.from, to: report.value.to, sessions: report.value.sessions_count }))
    $q.notify({ message: 'Top 10 copied — paste it in your group chat', color: 'positive' })
  } catch {
    $q.notify({ message: 'Could not copy on this device', color: 'negative' })
  }
}

const shortDate = (d) => (d ? new Date(`${d}T00:00:00`).toLocaleDateString('en-PH', { month: 'short', day: 'numeric' }) : '—')

onMounted(async () => {
  load()
  try {
    const ctx = await getOrganizerContext()
    const venues = [...(ctx?.businesses || []), ...(ctx?.clubs || []).flatMap((c) => c.businesses || [])]
    const seen = new Set()
    businessOptions.value = [
      { value: null, label: 'All my sessions' },
      ...venues.filter((b) => b?.id && !seen.has(b.id) && seen.add(b.id)).map((b) => ({ value: b.id, label: b.name })),
    ]
  } catch {
    // Venue filter is optional.
  }
})
</script>

<style scoped>
.top-row { gap: 12px; }
.top-rank {
  width: 30px;
  height: 30px;
  flex: 0 0 30px;
  border-radius: 50%;
  display: grid;
  place-items: center;
  font-weight: 800;
  font-size: 13px;
  color: #475569;
  background: #f1f5f9;
}
.top-rank--1 { background: #fde68a; color: #92400e; }
.top-rank--2 { background: #e5e7eb; color: #374151; }
.top-rank--3 { background: #fed7aa; color: #9a3412; }
.top-count { font-size: 1.25rem; font-weight: 800; line-height: 1.1; }
.you-tag {
  display: inline-block;
  padding: 1px 7px;
  border-radius: 999px;
  background: var(--lime);
  color: var(--brand-deep);
  font-size: 11px;
  font-weight: 700;
  vertical-align: 1px;
}
</style>
