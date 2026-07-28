import Image from "next/image";
import { Button } from "../_components/ui/button";
import { LogInIcon } from "lucide-react";
import { SignInButton } from "@clerk/nextjs";
import { auth } from "@clerk/nextjs/server";
import { redirect } from "next/navigation";

export default async function LoginPage() {
  const { userId } = await auth();
  if (userId) redirect("/");

  return (
    <div className="grid h-full grid-cols-1 lg:grid-cols-2">
      {/* ESQUERDA */}
      <div className="mx-auto flex h-full max-w-137.5 flex-col items-center justify-center px-6 py-8 text-center lg:p-8">
        <Image
          src="/logo-novo.png"
          width={173}
          height={39}
          alt="Finance AI"
          className="mb-8"
          loading="eager"
        />
        <h1 className="mb-3 text-4xl font-bold">Bem-vindo</h1>
        <p className="text-muted-foreground mb-8">
          A Finance AI é uma plataforma de gestão financeira gerenciada por Eduardo Drolhe que
          utiliza IA para monitorar suas movimentações, e oferecer insights personalizados,
          facilitando o controle do seu orçamento.
        </p>
        <SignInButton>
          <Button variant="outline">
            <LogInIcon className="mr-2" />
            Fazer Login ou criar conta
          </Button>
        </SignInButton>
      </div>
      {/* DIREITA */}
      <div className="relative hidden h-full w-full lg:block">
        <Image
          src="/login-novo.png"
          alt="Faça login"
          fill
          sizes="50vw"
          loading="eager"
          className="object-cover"
        />
      </div>
    </div>
  );
}
