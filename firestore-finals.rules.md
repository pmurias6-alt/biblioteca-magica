# Regles de Firestore pendents d'aplicar — col·lecció `finals`

**Estat:** les regles de producció NO són en aquest repositori. La funció «Escriu el teu final»
(PR de la millora Baldiri) fa servir la col·lecció `finals` i **fallarà en producció**
fins que aquest bloc s'afegeixi a les regles existents a la consola de Firebase.

**Com aplicar-ho:** Consola de Firebase → Firestore Database → Regles → enganxar el bloc
`match /finals/{fid}` **dins** del bloc `match /databases/{database}/documents { ... }`
actual, sense esborrar les regles existents de `roster`, `claims` ni de la resta de
col·leccions. La funció `esMestre()` s'ha d'adaptar a la condició que ja protegeix
el panell de mestre a les regles actuals (mateix criteri que per a `roster`).

```javascript
// Forma d'un document de `finals`:
// {uid, email, name, classId, teacher, bookId, bookTitle, title, text,
//  status: "pendent" | "aprovat" | "rebutjat", votes: {uid: true}, t}
match /finals/{fid} {
  // Llegir: l'autor sempre; el mestre, els de la seva classe;
  // qualsevol alumne identificat, només els aprovats (els finals de la classe).
  allow read: if request.auth != null
    && (resource.data.uid == request.auth.uid
        || esMestre()
        || resource.data.status == "aprovat");

  // Crear: només l'autor, sempre amb status "pendent" i sense vots.
  allow create: if request.auth != null
    && request.resource.data.uid == request.auth.uid
    && request.resource.data.status == "pendent"
    && request.resource.data.votes.size() == 0;

  // Actualitzar: el mestre només pot canviar l'status (aprovar/rebutjar);
  // un alumne només pot afegir el seu propi vot a un final aprovat.
  allow update: if request.auth != null
    && (
      (esMestre()
        && request.resource.data.diff(resource.data).affectedKeys().hasOnly(["status"]))
      ||
      (resource.data.status == "aprovat"
        && request.resource.data.diff(resource.data).affectedKeys().hasOnly(["votes"])
        && request.resource.data.votes[request.auth.uid] == true)
    );

  allow delete: if esMestre();
}
```

Un cop aplicat, comprovar a l'app: un alumne envia un final (queda «pendent»), el mestre
el veu a «Finals per aprovar», l'aprova i apareix a «Finals de la classe» amb votació.
