# Publicação na Google Play

O identificador definitivo revisado para o primeiro envio é `com.spotandroid.app`.
Ele está alinhado no Capacitor, Gradle, namespace Java e recursos Android. O Google
Play não permite trocar esse identificador depois que o aplicativo é criado.

A conta proprietária de publicação deve ser `spot.piloto@gmail.com`. Essa conta é
usada somente no Play Console e não é incluída no aplicativo nem no repositório.

## Preparação local

Execute:

```powershell
.\scripts\build-play-bundle.ps1
```

O script usa o JDK do Android Studio, sincroniza o Capacitor e gera o Android App
Bundle de release.

## Assinatura de release

A chave de upload fica em `%USERPROFILE%\.spotandroid\play-upload-key.jks`. As
credenciais ficam em `play-upload-key.xml`, criptografadas pelo DPAPI do Windows
para o usuário atual. Nenhum desses arquivos deve ficar no repositório. O Git ignora a pasta
android-signing-backup/ e os arquivos de assinatura. Se esses arquivos foram
copiados anteriormente para o repositório, considere a chave comprometida e
solicite uma nova redefinição da chave de upload no Google Play Console.
Nunca grave a senha em texto puro dentro do projeto.

Faça backup seguro dos dois arquivos. O XML só pode ser descriptografado pela
mesma conta do Windows na mesma máquina; para recuperação independente da máquina,
mantenha também a senha em um gerenciador de senhas do projeto.

## Google Play Console

1. Entre no Play Console com `spot.piloto@gmail.com`.
2. Crie o aplicativo com o application ID `com.spotandroid.app`.
3. Ative o Play App Signing e use esta chave somente como chave de upload.
4. Envie o `.aab` em um teste interno antes da produção.
5. Preencha ficha da loja, política de privacidade, segurança dos dados,
   classificação indicativa e declarações de conteúdo.
