import { FC, ReactNode } from 'react';
import classNames from 'classnames';
import { ConfigurableForm } from '@/components/configurableForm';
import { useStyles } from './styles/styles';
import { ACTIVE_HEADER } from './constant';
import { FormFullName } from '@/providers';
import { isDefined } from '@/utils';

interface ILayoutHeaderProps {
  collapsed?: boolean | undefined;
  headerFormId?: FormFullName | undefined;
  /** Extra content rendered on the right of the header form (e.g. search, a venue switcher, notifications). */
  extraContent?: ReactNode;
}

const LayoutHeader: FC<ILayoutHeaderProps> = ({ collapsed, headerFormId, extraContent }) => {
  const { styles } = useStyles();

  // `headerFormId === undefined` means the caller didn't pass the prop at all (use the
  // framework default). An explicit `null` means "no header form", which callers use to
  // rely entirely on `extraContent` for a fully custom header.
  const localHeaderFormId = headerFormId === undefined ? ACTIVE_HEADER : headerFormId;
  const hasForm = isDefined(localHeaderFormId);
  return (
    <div className={classNames(styles.layoutHeader, { collapsed })}>
      {hasForm && (
        <div className={styles.headerWrapper}>
          <ConfigurableForm
            mode="readonly"
            formId={localHeaderFormId}
            showFormInfoOverlay={false}
            showDataLoadingIndicator={false}
            showMarkupLoadingIndicator={false}
          />
        </div>
      )}
      {isDefined(extraContent) && (
        <div className={styles.layoutHeaderRight} style={hasForm ? undefined : { width: '100%' }}>
          {extraContent}
        </div>
      )}
    </div>
  );
};

export default LayoutHeader;
