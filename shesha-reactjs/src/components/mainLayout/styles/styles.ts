import { sheshaStyles } from '@/styles';
import { createStyles } from 'antd-style';

export const useStyles = createStyles(({ css, cx, responsive, token, prefixCls }) => {
  // variables
  const layoutTriggerHeight = sheshaStyles.layoutHeaderHeight; // @layout-trigger-height
  const shaPageToolbarHeight = '33px'; // @sha-page-toolbar-height
  // Was a hardcoded light-mode literal (#f0f2f5) that ignored the app theme entirely -
  // now derived from the same colorBgLayout token the ThemeProvider maps from
  // Shesha.ThemeSettings.layoutBackground, so a dark brand's content area is actually dark.
  const backgroundColor = token.colorBgLayout;
  const shaBorder = `1px solid ${token.colorBorderSecondary}`;
  const shaSiderExpandedWidth = '250px'; // @sha-sider-expanded-width
  const shaSiderCollapsedWidth = '60px'; // @sha-sider-collapsed-width

  const shaAntTransition = 'all 0.3s cubic-bezier(0.2, 0, 0, 1) 0s'; // @sha-ant-transition
  const antdTransition = css`
    transition: ${shaAntTransition};
  `;
  const marginLeftTransition = css`
    ${antdTransition}
    margin-left: ${shaSiderExpandedWidth};

    &.collapsed {
      margin-left: ${shaSiderCollapsedWidth};
    }  
  `;

  const flexCenterAlignedSpaceBetween = css`
    display: flex;
    justify-content: space-between;
    align-items: center;
  `;

  const layout = cx(
    'site-layout',
    css`
        min-height: 100vh;
    `,
  );
  const headerPart = css`
        display: flex;
        align-items: center;
    `;
  const antLayoutHeader = cx(css`
    border-bottom: ${shaBorder};
    position: fixed !important;
    z-index: 999 !important;
    isolation: isolate;
    width: 100%;
    padding: unset;
    overflow: visible;
    min-height: ${layoutTriggerHeight};
    height: auto;
    // AntD's Layout.Header has its own default background (independent of
    // colorBgLayout/colorBgContainer) that isn't derived from the app's theme -
    // without this override a dark brand's header renders as AntD's stock navy.
    background: ${backgroundColor};
  `);

  const layoutHeader = cx(css`
    min-height: ${layoutTriggerHeight};
    height: auto;
    display: flex;
    justify-content: space-between;
    align-items: center;
    ${marginLeftTransition}
  `);

  const layoutHeaderLeft = css`
        .search {
          display: flex;
          align-items: center;
          margin-left: ${sheshaStyles.paddingLG}px;
        }

        .logo,
        .search {
            ${responsive.tablet} {
            display: none;
          }
        }
    `;

  const customComponents = cx(css`
    margin-right: ${sheshaStyles.paddingLG}px;
    padding: 0px 10px 0px 10px;
  `);

  const layoutHeaderRight = css`
    ${headerPart}
  
    .actions {
      margin-right: ${sheshaStyles.paddingLG}px;
      color: ${token.colorPrimary};

      .action-icon {
        font-size: 16px;
        border-radius: 8px;

        &:hover {
          color: white;
          background-color: ${token.colorPrimaryBgHover};
        }
      }

      .hidden-sm-scr {
        // @media @phone-lg-size-query
          ${responsive.mobile} {
          display: none;
        }
      }
    }

    .account {
      .${prefixCls}-avatar {
        margin-left: ${sheshaStyles.paddingLG}px;
      }

      .${prefixCls}-dropdown-link {
        margin-left: 15px;
        color: black;

        &:hover {
          color: ${token.colorPrimary};
        }
      }

      .separator {
        border-left: 2px solid rgba(189, 189, 189, 0.37);
        margin-right: 5px;
      }

      ${responsive.tablet} {
        display: none;
      }
    }
  `;

  const sider = cx(css``);
  const content = cx(css`
    ${marginLeftTransition}
    margin-top: var(--sha-header-height, ${sheshaStyles.layoutHeaderHeight});
    height: calc(100vh - var(--sha-header-height));
    background: ${backgroundColor};
    position: relative;
    
    &::before {
      content: '';
      display: block;
      height: 0px;
      width: 100%;
      pointer-events: none;
    }
  `);

  const mainSider = css`
    overflow-x: hidden;
    height: 100vh;
    position: fixed !important;
    left: 0;

    z-index: 1000;
    flex: 0 0 ${shaSiderExpandedWidth} !important;
    max-width: ${shaSiderExpandedWidth}  !important;
    min-width: ${shaSiderExpandedWidth}  !important;
    width: ${shaSiderExpandedWidth}  !important;

    // AntD's Sider defaults to its own hardcoded dark-navy theme background
    // (independent of the app's colorBgLayout token) unless a theme prop is
    // passed - override it directly so the sider matches the rest of the app.
    background: ${backgroundColor} !important;

    .${prefixCls}-layout-sider-trigger {
      background: ${backgroundColor} !important;
    }

    ${sheshaStyles.thinScrollbars}

    // Optional brand/logo slot (siderHeaderContent prop) - a normal flow child sized to the
    // header row height, not an absolutely-positioned overlay on top of the menu.
    // Sits in the same top-of-sider box as the sider-trigger element below (which AntD
    // positions absolutely, top: 0) - raised above it via z-index so a custom brand
    // lockup is never hidden behind AntD's own collapse-trigger bar.
    .logo {
      min-height: ${layoutTriggerHeight};
      box-sizing: border-box;
      position: relative;
      z-index: 2;
      background: ${backgroundColor};
    }

    // Optional signed-in-user slot (siderFooterContent prop), pinned to the bottom of the
    // (already position:fixed, 100vh-tall) Sider.
    .sider-footer {
      position: absolute;
      bottom: 0;
      left: 0;
      width: 100%;
      box-sizing: border-box;
    }

    .${prefixCls}-layout-sider-children {
      width: ${shaSiderExpandedWidth}  !important;

      .${prefixCls}-menu-inline-collapsed {
        width: inherit;
      }
    }

    .${prefixCls}-layout-sider-trigger {
      top: 0 !important; // By default, the trigger is at the bottom. But we want it to be at the top for the sake of of
      width: ${shaSiderExpandedWidth} !important;
      font-size: 18px;
    }

    &.${prefixCls}-layout-sider-collapsed {
      flex: 0 0 ${shaSiderCollapsedWidth} !important;
      max-width: ${shaSiderCollapsedWidth} !important;
      min-width: ${shaSiderCollapsedWidth}  !important;
      width: ${shaSiderCollapsedWidth} !important;

      .${prefixCls}-layout-sider-children {
        width: ${shaSiderCollapsedWidth} !important;
      }

      .${prefixCls}-layout-sider-trigger {
        width: ${shaSiderCollapsedWidth} !important;
      }
    }
  `;

  const mainArea = cx(css`
    position: relative;
    height: 100%;
    overflow: auto;
  `);

  const headerWrapper = cx(css`
    width: 100%;
  `);

  const shaSiteLayoutBackground = css`
    background: ${backgroundColor};

    .sha-site-layout-toolbar {
      ${flexCenterAlignedSpaceBetween}
      min-height: ${shaPageToolbarHeight};
      background: white;

      margin: -2px;
      margin-bottom: 2px;
    }

    .sha-index-table-full {
      .sha-index-table-controls {
        background: white;
      }
    }
  `;

  return {
    layout,
    antLayoutHeader,
    layoutHeader,
    layoutHeaderLeft,
    layoutHeaderRight,
    sider,
    content,
    mainSider,
    mainArea,
    shaSiteLayoutBackground,
    customComponents,
    headerWrapper,
  };
});
