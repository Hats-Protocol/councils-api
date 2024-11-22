import { MemberSelectionType, ThresholdType } from "./generated/graphql";

export function toMemberSelectionType(
  value: string | null
): MemberSelectionType | null {
  switch (value) {
    case "ALLOWLIST":
      return MemberSelectionType.Allowlist;
    case "ELECTION":
      return MemberSelectionType.Election;
    default:
      return null;
  }
}

export function toThresholdType(value: string | null): ThresholdType | null {
  switch (value) {
    case "ABSOLUTE":
      return ThresholdType.Absolute;
    case "RELATIVE":
      return ThresholdType.Relative;
    default:
      return null;
  }
}

export function fromMemberSelectionType(
  value: MemberSelectionType | null
): string | null {
  return value ? value.toString() : null;
}

export function fromThresholdType(value: ThresholdType | null): string | null {
  return value ? value.toString() : null;
}
