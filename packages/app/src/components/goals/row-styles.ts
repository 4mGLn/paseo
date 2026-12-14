import { StyleSheet } from "react-native-unistyles";
import { createCardRowGeometry } from "@/components/ui/control-geometry";

/**
 * Rows inside the Goals screen's cards. These are goal content (tasks, activity, recovery), not
 * settings, so they keep their own layout instead of the adaptive `SettingsRow`.
 */
export const goalRowStyles = StyleSheet.create((theme) => ({
  row: createCardRowGeometry(theme),
  rowContent: {
    flex: 1,
    marginRight: theme.spacing[3],
  },
  rowTitle: {
    color: theme.colors.foreground,
    fontSize: theme.fontSize.base,
  },
  rowHint: {
    color: theme.colors.foregroundMuted,
    fontSize: theme.fontSize.sm,
    marginTop: theme.spacing[1],
  },
}));
