type AnnonceFormProps = {
  action: (formData: FormData) => void | Promise<void>;
  annonce?: {
    titre: string;
    description: string;
    prix: number;
  };
  buttonText: string;
};

export function AnnonceForm({ action, annonce, buttonText }: AnnonceFormProps) {
  return (
    <form action={action}>
      <div>
        <label htmlFor="titre">Titre:</label>
        <input
          id="titre"
          name="titre"
          type="text"
          defaultValue={annonce?.titre || ""}
          required
        />
      </div>

      <div>
        <label htmlFor="description">description : </label>
        <input
          id="description"
          name="description"
          type="text"
          defaultValue={annonce?.description || ""}
          required
        />
      </div>

      <div>
        <label htmlFor="prix">Prix : </label>
        <textarea
          id="prix"
          name="prix"
          //defaultValue={annonce?.prix || 0}
          required
        />
      </div>

      <button type="submit">{buttonText}</button>
    </form>
  );
}
