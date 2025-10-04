import { memo } from "react";
import type { FC, ReactNode } from "react";

interface IProps {
  children?: ReactNode;
}

const Recommend: FC<IProps> = () => {
  return <div>Template</div>;
};

export default memo(Recommend);
