import { GQLMemberSelectionType, GQLThresholdType } from "./generated/graphql";

export const toMemberSelectionType = (
  type: string | null | undefined
): GQLMemberSelectionType | null => {
  switch (type) {
    case "ALLOWLIST":
      return GQLMemberSelectionType.Allowlist;
    case "ELECTION":
      return GQLMemberSelectionType.Election;
    default:
      return null;
  }
};

export const toThresholdType = (
  type: string | null | undefined
): GQLThresholdType | null => {
  switch (type) {
    case "ABSOLUTE":
      return GQLThresholdType.Absolute;
    case "RELATIVE":
      return GQLThresholdType.Relative;
    default:
      return null;
  }
};

export function fromMemberSelectionType(
  value: GQLMemberSelectionType | null
): string | null {
  return value ? value.toString() : null;
}

export function fromThresholdType(
  value: GQLThresholdType | null
): string | null {
  return value ? value.toString() : null;
}
