import Image from "next/image";
import { Button } from "../_components/ui/button";
import { LogInIcon } from "lucide-react";

const LoginPage = () => {

    return ( 
        <div className="grid h-full grid-cols-2">
        {/* ESQUERDA */}
        <div className="mx-auto flex h-full max-w-137.5 flex-col items-center justify-center p-8 text-center">
          <Image
            src="/logo.png"
            width={173}
            height={39}
            alt="Finance AI"
            className="mb-8"
          />
          <h1 className="mb-3 text-4xl font-bold">Bem-vindo</h1>
          <p className="mb-8 text-muted-foreground">
            A Finance AI é uma plataforma de gestão financeira que utiliza IA para
            monitorar suas movimentações, e oferecer insights personalizados,
            facilitando o controle do seu orçamento.
          </p>
          <Button variant="outline">
            <LogInIcon className="mr-2" />
            Fazer Login ou criar conta
          </Button>
        </div>
        {/* DIREITA */}
        <div className="relative h-full w-full">
          <Image
            src="/login.png"
            alt="Faça login"
            fill
            sizes="50vw"
            loading="eager"
            className="object-cover"
          />
        </div>
      </div>
    );
};
export default LoginPage;