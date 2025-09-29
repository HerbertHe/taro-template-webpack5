import React, { FC, PropsWithChildren, useEffect } from "react";
import { useDidShow, useDidHide } from "@tarojs/taro";
import { IntlProvider } from "react-intl";

import { LocaleContextProvider, useLocale } from "./hooks/useLocale";

// 全局样式
import "./app.less";

const ChildrenWrapper: FC<PropsWithChildren> = ({ children }) => {
  const { locale } = useLocale();

  // i18n
  return <IntlProvider locale={locale}>{children}</IntlProvider>;
};

function App(props) {
  useEffect(() => {});

  // 对应 onShow
  useDidShow(() => {});

  // 对应 onHide
  useDidHide(() => {});

  return (
    <LocaleContextProvider>
      <ChildrenWrapper>{props.children}</ChildrenWrapper>
    </LocaleContextProvider>
  );
}

export default App;
