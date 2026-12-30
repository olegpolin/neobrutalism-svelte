<script lang="ts">
  import ActivityIcon from '@lucide/svelte/icons/activity';
  import ArrowLeftRightIcon from '@lucide/svelte/icons/arrow-left-right';
  import BellIcon from '@lucide/svelte/icons/bell';
  import BookOpenIcon from '@lucide/svelte/icons/book-open';
  import BuildingComplexIcon from '@lucide/svelte/icons/building-complex';
  import CalendarIcon from '@lucide/svelte/icons/calendar';
  import ChartBarIcon from '@lucide/svelte/icons/chart-bar';
  import ChartLineIcon from '@lucide/svelte/icons/chart-line';
  import ChartPieIcon from '@lucide/svelte/icons/chart-pie';
  import CircleQuestionMarkIcon from '@lucide/svelte/icons/circle-question-mark';
  import CreditCardIcon from '@lucide/svelte/icons/credit-card';
  import FileTextIcon from '@lucide/svelte/icons/file-text';
  import GlobeIcon from '@lucide/svelte/icons/globe';
  import MessageSquareIcon from '@lucide/svelte/icons/message-square';
  import PaletteIcon from '@lucide/svelte/icons/palette';
  import ShieldIcon from '@lucide/svelte/icons/shield';
  import TargetIcon from '@lucide/svelte/icons/target';
  import TrendingUpIcon from '@lucide/svelte/icons/trending-up';
  import UserIcon from '@lucide/svelte/icons/user';
  import WalletIcon from '@lucide/svelte/icons/wallet';
  import * as Card from '#lib/components/ui/card/index.js';
  import * as Sidebar from '#lib/components/ui/sidebar/index.js';

  const sections = [
    {
      label: 'Planning',
      items: [
        { title: 'Documents', icon: FileTextIcon },
        { title: 'Budget', icon: WalletIcon },
        { title: 'Reports', icon: ChartBarIcon },
        { title: 'Goals', icon: TargetIcon },
        { title: 'Calendar', icon: CalendarIcon },
      ],
    },
    {
      label: 'Support',
      items: [
        { title: 'Help Center', icon: CircleQuestionMarkIcon },
        { title: 'Docs', icon: BookOpenIcon },
        { title: 'Contact Us', icon: MessageSquareIcon },
        { title: 'Status', icon: ActivityIcon },
        { title: 'Community', icon: GlobeIcon },
      ],
    },
    {
      label: 'Overview',
      active: 'Analytics',
      items: [
        { title: 'Analytics', icon: ChartLineIcon },
        { title: 'Transactions', icon: ArrowLeftRightIcon },
        { title: 'Investments', icon: TrendingUpIcon },
        { title: 'Accounts', icon: BuildingComplexIcon },
        { title: 'Spending', icon: ChartPieIcon },
      ],
    },
    {
      label: 'Account',
      active: 'Billing',
      items: [
        { title: 'Profile', icon: UserIcon },
        { title: 'Billing', icon: CreditCardIcon },
        { title: 'Notifications', icon: BellIcon },
        { title: 'Security', icon: ShieldIcon },
        { title: 'Appearance', icon: PaletteIcon },
      ],
    },
  ];
</script>

<Sidebar.Provider class="grid min-h-0 grid-cols-2 gap-(--gap)">
  {#each sections as { label, active, items } (label)}
    <Card.Root class="min-w-0 py-0">
      <Sidebar.Group>
        <Sidebar.GroupLabel>{label}</Sidebar.GroupLabel>
        <Sidebar.Menu>
          {#each items as { title, icon: Icon } (title)}
            <Sidebar.MenuItem>
              <Sidebar.MenuButton isActive={title === active}>
                <Icon /> <span>{title}</span>
              </Sidebar.MenuButton>
            </Sidebar.MenuItem>
          {/each}
        </Sidebar.Menu>
      </Sidebar.Group>
    </Card.Root>
  {/each}
</Sidebar.Provider>
