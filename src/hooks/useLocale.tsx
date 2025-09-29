import Taro from "@tarojs/taro";
import { createContext, useCallback, useContext, useState } from "react";

const Context = createContext<{
  useLocale: () => {
    locale: string;
    setLocale: (locale: string) => void;
  };
}>({
  useLocale: () => {
    throw new Error("Not implemented");
  },
});

export const LocaleContextProvider = ({
  children,
}: {
  children: React.ReactNode;
}) => {
  const appBaseInfo = Taro.getAppBaseInfo();
  const [locale, setLocale] = useState<string>(appBaseInfo.language || "zh-CN");

  const useLocaleDispatcher = useCallback(() => {
    return { locale, setLocale };
  }, [locale, setLocale]);

  return (
    <Context.Provider value={{ useLocale: useLocaleDispatcher }}>
      {children}
    </Context.Provider>
  );
};

/**
 * 使用 locale 的 hook
 * @returns
 */
export const useLocale = () => {
  const { useLocale: useLocaleDispatcher } = useContext(Context);
  return useLocaleDispatcher!();
};
