"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { toast } from "@/components/toast";
import { useI18n } from "@/components/I18nProvider";
import  { apiClient, type AdminGame, type CreateGamePayload, type UpdateGamePayload } from "@/lib";
import { toErrorMessage } from "@/lib/utils";

export function useAdminGames(token: string, enabled: boolean) {
  const { t } = useI18n();
  const queryClient = useQueryClient();
  const gamesKey = ["admin-games", token];

  const gamesQuery = useQuery<{ games: AdminGame[] }>({
    queryKey: gamesKey,
    queryFn: () => apiClient.getAdminGames(token),
    enabled,
  });

  const notifyAfterMutation = (successKey: "admin_games_saved" | "admin_games_deleted") => ({
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: gamesKey });
      toast.success(t(successKey));
    },
    onError: (cause: unknown) => toast.error(toErrorMessage(cause, t("common_unexpected_error"))),
  });

  const createMutation = useMutation({
    mutationFn: (payload: CreateGamePayload) => apiClient.createAdminGame(payload, token),
    ...notifyAfterMutation("admin_games_saved"),
  });

  const updateMutation = useMutation({
    mutationFn: ({ slug, payload }: { slug: string; payload: UpdateGamePayload }) => apiClient.updateAdminGame(slug, payload, token),
    ...notifyAfterMutation("admin_games_saved"),
  });

  const removeMutation = useMutation({
    mutationFn: (slug: string) => apiClient.removeAdminGame(slug, token),
    ...notifyAfterMutation("admin_games_deleted"),
  });

  return {
    games: gamesQuery.data?.games ?? [],
    loadingGames: gamesQuery.isLoading || gamesQuery.isFetching,
    gamesError: gamesQuery.error ? toErrorMessage(gamesQuery.error, t("common_unexpected_error")) : null,
    savingGame: createMutation.isPending || updateMutation.isPending,
    deletingGame: removeMutation.isPending,
    createGame: (payload: CreateGamePayload) => createMutation.mutateAsync(payload),
    updateGame: (slug: string, payload: UpdateGamePayload) => updateMutation.mutateAsync({ slug, payload }),
    removeGame: (slug: string) => removeMutation.mutateAsync(slug),
  };
}