<template>
  <q-btn
    flat
    round
    class="tap-44"
    color="grey-8"
    icon="eva-more-vertical-outline"
    :aria-label="player?.display_name ? `Actions for ${player.display_name}` : 'Player actions'"
  >
    <q-menu auto-close>
      <q-list style="min-width: 220px">
        <q-item
          v-for="option in options"
          :key="option.action"
          :clickable="!option.disabled"
          :disable="option.disabled"
          @click="emitAction(option)"
        >
          <q-item-section avatar>
            <q-icon :name="option.icon" :color="option.color || 'grey-8'" size="18px" />
          </q-item-section>
          <q-item-section :class="option.color ? `text-${option.color}` : ''">
            {{ option.label }}
            <q-item-label v-if="option.caption" caption>{{ option.caption }}</q-item-label>
          </q-item-section>
        </q-item>
        <q-item v-if="!options.length" disable>
          <q-item-section class="text-grey-6">No actions (in a match)</q-item-section>
        </q-item>
      </q-list>
    </q-menu>
  </q-btn>
</template>

<script setup>
import { computed } from 'vue'
import { formatRating } from 'src/utils/ratings'

const props = defineProps({
  // Session has court-segregation groups → offer "Set group…".
  hasGroups: { type: Boolean, default: false },
  player: { type: Object, default: null },
})
const emit = defineEmits(['action'])

// Which organizer actions make sense per player state. In-match players are
// managed through the match card (cancel / replace), not here.
const options = computed(() => {
  const status = props.player?.status
  if (!status) return []
  const acts = []
  // Self-joined guest waiting for the organizer.
  if (status === 'pending_approval') {
    return [
      { action: 'approve', label: 'Approve & check in', icon: 'eva-checkmark-circle-outline', color: 'positive' },
      { action: 'reject', label: 'Decline', icon: 'eva-close-circle-outline', color: 'negative' },
    ]
  }
  if (status === 'registered') {
    acts.push({ action: 'check_in', label: 'Check in', icon: 'eva-checkmark-circle-outline' })
  }
  if (status === 'waiting') {
    acts.push({ action: 'break', label: 'Put on break', icon: 'eva-clock-outline' })
    acts.push({ action: 'no_show', label: 'Mark no-show', icon: 'eva-eye-off-outline', color: 'negative' })
    acts.push({ action: 'injured', label: 'Mark injured', icon: 'eva-thermometer-outline', color: 'negative' })
    acts.push({ action: 'check_out', label: 'Check out', icon: 'eva-log-out-outline', color: 'negative' })
  }
  if (status === 'on_break') {
    acts.push({ action: 'back', label: 'Return to queue', icon: 'eva-undo-outline' })
    acts.push({ action: 'check_out', label: 'Check out', icon: 'eva-log-out-outline', color: 'negative' })
  }
  if (['no_show', 'injured', 'checked_out'].includes(status)) {
    acts.push({ action: 'reinstate', label: 'Back to queue', icon: 'eva-undo-outline' })
  }
  if (status === 'cooling_down') {
    acts.push({ action: 'reinstate', label: 'Skip cooldown', icon: 'eva-flash-outline' })
  }
  // Edit name — only meaningful for guests (registered users' names come from
  // their account, so the item is shown grayed out for them). Not offered
  // while the player is actively in a match.
  if (!['up_next', 'called', 'playing'].includes(status)) {
    const isGuest = props.player?.is_guest || !props.player?.user_id
    acts.push({
      action: 'edit_name',
      label: 'Edit name',
      icon: 'eva-edit-2-outline',
      disabled: !isGuest,
      caption: isGuest ? null : 'From account',
    })
  }

  // Skill level — any state (a mid-match change only affects future
  // matchmaking, not the game in progress).
  acts.push({
    action: 'edit_rating',
    label: 'Edit skill level',
    icon: 'eva-bar-chart-outline',
    caption: props.player?.rating ? `Now ${formatRating(props.player.rating)}` : 'Unrated',
  })

  // Leaderboard: leave a player off the ranking (or put them back) — e.g.
  // a locked pair that split up after winning games together.
  if (status !== 'pending_approval') {
    acts.push(props.player?.leaderboard_hidden
      ? { action: 'leaderboard_show', label: 'Put back on the leaderboard', icon: 'eva-eye-outline' }
      : { action: 'leaderboard_hide', label: 'Leave off the leaderboard', icon: 'eva-eye-off-outline', caption: 'Still plays and queues' })
  }

  // Court segregation group (handled by the page).
  if (props.hasGroups && !['checked_out', 'no_show'].includes(status)) {
    acts.push({ action: 'set_group', label: 'Set group…', icon: 'eva-grid-outline' })
  }

  // Partner lock (handled by the page, not a queue transition): pairs stay
  // on the same team in every generated match until unlocked.
  if (!['checked_out', 'no_show'].includes(status)) {
    if (props.player?.locked_partner_id) {
      acts.push({ action: 'unlock_partner', label: 'Unlock partner', icon: 'eva-link-2-outline' })
    } else {
      acts.push({ action: 'lock_partner', label: 'Lock partner…', icon: 'eva-link-outline' })
    }
  }
  return acts
})

function emitAction(option) {
  if (option.disabled) return
  emit('action', { player: props.player, action: option.action, extra: option.extra })
}
</script>
