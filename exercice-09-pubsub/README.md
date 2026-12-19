# Exercice — Notification simple (Pub/Sub)

> Énoncé (page 195) :
> 1. créer un subscriber
> 2. s'abonner au canal `notifications`
> 3. afficher chaque message reçu
> 4. créer un publisher
> 5. publier le message `hello`
>
> Résultat attendu :
> ```
> notifications
> hello
> ```

## Lancer

```bash
npm run ex9
```

Le script crée d'abord le subscriber et l'abonne au canal
`notifications`, attend un court instant pour laisser l'abonnement
s'établir, puis crée un publisher qui publie le message `hello`. Le
callback du subscriber affiche alors le canal et le message reçus.
