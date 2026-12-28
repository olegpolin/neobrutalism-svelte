<script lang="ts">
  import { IsMobile } from '#lib/hooks/is-mobile.svelte.js';
  import AccountAccess from './account-access.svelte';
  import Analytics from './analytics.svelte';
  import ClaimableBalance from './claimable-balance.svelte';
  import ContributionHistory from './contribution-history.svelte';
  import DistributeTrack from './distribute-track.svelte';
  import DividendIncome from './dividend-income.svelte';
  import NewChat from './new-chat.svelte';
  import NewMilestone from './new-milestone.svelte';
  import NotificationSettings from './notification-settings.svelte';
  import Payments from './payments.svelte';
  import PayoutThreshold from './payout-threshold.svelte';
  import PowerUsage from './power-usage.svelte';
  import QrConnect from './qr-connect.svelte';
  import SavingsTargets from './savings-targets.svelte';
  import SidebarNav from './sidebar-nav.svelte';
  import UiElements from './ui-elements.svelte';

  const isMobile = new IsMobile();

  // Columns appear as the container gets wider.
  const columns = [
    { cards: [UiElements, SidebarNav, SavingsTargets], class: 'flex' },
    {
      cards: [ContributionHistory, ClaimableBalance, DividendIncome],
      class: 'hidden @4xl:flex',
    },
    { cards: [NewMilestone, PayoutThreshold, AccountAccess], class: 'hidden @min-[84rem]:flex' },
    { cards: [QrConnect, NewChat, Payments], class: 'hidden @2xl:flex' },
    {
      cards: [DistributeTrack, Analytics, NotificationSettings, PowerUsage],
      class: 'hidden @min-[112rem]:flex',
    },
  ];
</script>

<!-- On phones the cards are a picture at half size that runs off the screen. -->
<div class="relative overflow-hidden">
  <div
    class="@container [--gap:--spacing(6)] max-md:w-[280vw] max-md:[zoom:0.5]"
    inert={isMobile.current}
  >
    <div
      class="grid gap-(--gap) pr-1 pb-1 [--muted:var(--background)] max-md:px-8 @2xl:grid-cols-2 @4xl:grid-cols-3 @min-[84rem]:grid-cols-4 @min-[112rem]:grid-cols-5"
    >
      {#each columns as { cards, class: className }, i (i)}
        <div class={['min-w-0 flex-col gap-(--gap)', className]}>
          {#each cards as Card (Card)}
            <Card />
          {/each}
        </div>
      {/each}
    </div>
  </div>
  <div
    class="pointer-events-none absolute inset-x-0 bottom-0 h-48 bg-linear-to-t from-background to-transparent lg:h-64"
  ></div>
</div>
