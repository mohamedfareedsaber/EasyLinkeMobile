import { useTranslation } from 'react-i18next';

import { TabPlaceholderScreen } from '@/shared/ui/TabPlaceholderScreen';

export default function DuesRoute() {
  const { t } = useTranslation();
  return <TabPlaceholderScreen title={t('tabs.dues', { defaultValue: 'المستحقات' })} />;
}
