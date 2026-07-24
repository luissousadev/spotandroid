# Publicação na Google Play

O projeto Capacitor usa o identificador provisório `com.spotandroid.app`. Defina o identificador definitivo antes da primeira publicação: ele não poderá ser alterado depois que o app for criado no Google Play Console.

## Preparação local

1. Instale Android Studio, Android SDK e JDK 21.
2. Configure `JAVA_HOME` e `ANDROID_HOME`.
3. Execute `npm run android:aab` para gerar o Android App Bundle de release.

## Assinatura de release

Crie ou forneça um keystore de upload. Nunca envie o arquivo `.jks` ou senhas ao repositório. Antes de gerar o AAB, configure no PowerShell:

```powershell
$env:SPOTANDROID_KEYSTORE_PATH='C:\caminho\upload-key.jks'
$env:SPOTANDROID_KEYSTORE_PASSWORD='senha-do-keystore'
$env:SPOTANDROID_KEY_ALIAS='alias-da-chave'
$env:SPOTANDROID_KEY_PASSWORD='senha-da-chave'
npm run android:aab
```

O Gradle usa essas variáveis somente no ambiente local; as credenciais não ficam gravadas no projeto.

## Google Play Console

1. Crie o aplicativo com o mesmo application ID.
2. Ative o Play App Signing.
3. Envie o `.aab` em um teste interno antes da produção.
4. Preencha ficha da loja, política de privacidade, segurança dos dados, classificação indicativa e declarações de conteúdo.

As credenciais da conta Google Play e a chave de assinatura serão associadas numa etapa posterior.
