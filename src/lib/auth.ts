import { redirect } from "next/navigation";

import { createSupabaseServerClient } from "@/infrastructure/supabase/server";

export const getRequiredUser = async () => {
  const supabase = await createSupabaseServerClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    redirect("/auth/login");
  }

  return { supabase, user };
};
