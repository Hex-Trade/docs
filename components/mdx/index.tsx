import type { ImgHTMLAttributes } from "react";
import Image from "next/image";
import { Accordion, AccordionGroup } from "./Accordion";
import { Note, Tip, Warning } from "./Callout";
import { Card, Cards } from "./Card";
import { Step, Steps } from "./Steps";
import { Video } from "./Video";
import { AlgorithmCatalog } from "../AlgorithmCatalog";
import { BrokerHeading } from "./BrokerHeading";
import { BrokerTable } from "./BrokerTable";
import { DashboardPagesTable } from "./DashboardPagesTable";
import { ContractSpecsTable } from "./ContractSpecsTable";
import { InstrumentTable } from "./InstrumentTable";
import {
  AlgorithmPills,
  AllPlatformPills,
  CfdPills,
  CopyTradePills,
  HyperliquidPills,
  FuturesPills,
  PlatformIcons,
  PlatformPills,
  WebhookPills,
} from "./PlatformPills";
import { PayloadExample } from "./PayloadExample";
import { WebhookPlatformTable } from "./WebhookPlatformTable";
import { DiscordBadge } from "../DiscordBadge";
import { BrokerDiscordTable, CfdPropDiscordTable, FuturesPropDiscordTable } from "./DiscordTables";

function MdxImage(props: ImgHTMLAttributes<HTMLImageElement>) {
  const cutout = props.src === "/hex-logo.png" || String(props.className ?? "").includes("logo-cutout");
  const { src, width, height } = props;

  if (typeof src !== "string" || src.startsWith("http") || src.startsWith("//")) {
    return <img {...props} className={cutout ? "logo-cutout" : props.className} />;
  }

  return (
    <Image
      src={src}
      alt={props.alt ?? ""}
      width={typeof width === "number" ? width : 1200}
      height={typeof height === "number" ? height : 800}
      className={cutout ? "logo-cutout" : props.className}
      style={props.style}
      draggable={props.draggable}
    />
  );
}

export const mdxComponents = {
  img: MdxImage,
  Accordion,
  AccordionGroup,
  Note,
  Tip,
  Warning,
  Card,
  Cards,
  Step,
  Steps,
  Video,
  AlgorithmCatalog,
  BrokerTable,
  DashboardPagesTable,
  BrokerHeading,
  InstrumentTable,
  ContractSpecsTable,
  PlatformPills,
  PlatformIcons,
  CopyTradePills,
  WebhookPills,
  AlgorithmPills,
  AllPlatformPills,
  FuturesPills,
  CfdPills,
  HyperliquidPills,
  PayloadExample,
  WebhookPlatformTable,
  DiscordBadge,
  BrokerDiscordTable,
  FuturesPropDiscordTable,
  CfdPropDiscordTable,
};
