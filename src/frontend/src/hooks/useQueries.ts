import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import type { ProductInput } from "../backend.d";
import { useActor } from "./useActor";

export function useGetAllProducts() {
  const { actor, isFetching } = useActor();
  return useQuery({
    queryKey: ["products"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getAllProducts();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useGetUserStats() {
  const { actor, isFetching } = useActor();
  return useQuery({
    queryKey: ["stats"],
    queryFn: async () => {
      if (!actor) return null;
      return actor.getUserStats();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useGetCurrentUserProfile() {
  const { actor, isFetching } = useActor();
  return useQuery({
    queryKey: ["currentProfile"],
    queryFn: async () => {
      if (!actor) return null;
      return actor.getCurrentUserProfile();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useAddProduct() {
  const { actor } = useActor();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (input: ProductInput) => {
      if (!actor) throw new Error("Not connected");
      return actor.addProduct(input);
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["products"] });
    },
  });
}

export function useCreateOrUpdateProfile() {
  const { actor } = useActor();
  return useMutation({
    mutationFn: async ({
      name,
      email,
      userType,
    }: {
      name: string;
      email: string;
      userType: import("../backend.d").UserType;
    }) => {
      if (!actor) throw new Error("Not connected");
      return actor.createOrUpdateUserProfile(name, email, userType);
    },
  });
}
