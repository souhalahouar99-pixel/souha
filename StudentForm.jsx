import React, { useState } from "react";
import "./StudentForm.css";

function StudentForm({
  onAjouterEtudiant,
  etudiantAModifier,
  onModifierEtudiant
}) {
  // Initialisation des états
  const [nom, setNom] = useState(etudiantAModifier?.nom || "");
  const [prenom, setPrenom] = useState(etudiantAModifier?.prenom || "");
  const [email, setEmail] = useState(etudiantAModifier?.email || "");
  const [telephone, setTelephone] = useState(etudiantAModifier?.telephone || "");
  const [filiere, setFiliere] = useState(etudiantAModifier?.filiere || "");
  const [anneeEtude, setAnneeEtude] = useState(etudiantAModifier?.anneeEtude || "");
  const [groupe, setGroupe] = useState(etudiantAModifier?.groupe || "");
  const [ville, setVille] = useState(etudiantAModifier?.ville || "");
  const [image, setImage] = useState(etudiantAModifier?.image || "");

  // État des erreurs
  const [erreurs, setErreurs] = useState({});

  // Gérer la sélection de l'image
  const handleImage = (e) => {
    const fichier = e.target.files[0];

    if (fichier) {
      setImage(URL.createObjectURL(fichier));
    }
  };

  // Vérifier les données
  const validerFormulaire = () => {
    const nouvellesErreurs = {};

    if (!nom.trim()) {
      nouvellesErreurs.nom = "Le nom est obligatoire";
    }

    if (!prenom.trim()) {
      nouvellesErreurs.prenom = "Le prénom est obligatoire";
    }

    if (!email.trim()) {
      nouvellesErreurs.email = "L'email est obligatoire";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      nouvellesErreurs.email = "Format email invalide";
    }

    if (!telephone.trim()) {
      nouvellesErreurs.telephone = "Le téléphone est obligatoire";
    }

    if (!filiere) {
      nouvellesErreurs.filiere = "Choisissez une filière";
    }

    if (!anneeEtude) {
      nouvellesErreurs.anneeEtude = "Choisissez une année";
    }

    if (!groupe) {
      nouvellesErreurs.groupe = "Choisissez un groupe";
    }

    if (!ville.trim()) {
      nouvellesErreurs.ville = "La ville est obligatoire";
    }

    setErreurs(nouvellesErreurs);

    return Object.keys(nouvellesErreurs).length === 0;
  };

  // Soumission du formulaire
  const handleSubmit = (e) => {
    e.preventDefault();

    if (!validerFormulaire()) {
      return;
    }

    const nouvelEtudiant = {
      nom,
      prenom,
      email,
      telephone,
      filiere,
      anneeEtude,
      groupe,
      ville,
      image
    };

    if (etudiantAModifier) {
      onModifierEtudiant(nouvelEtudiant);
    } else {
      onAjouterEtudiant(nouvelEtudiant);
    }
  };

  return (
    <div className="student-form-container">
      <h2>
        {etudiantAModifier ? "Modifier un étudiant" : "Ajouter un étudiant"}
      </h2>

      <form onSubmit={handleSubmit}>

        <label htmlFor="nom">Nom :</label>
        <input
          id="nom"
          type="text"
          value={nom}
          onChange={(e) => setNom(e.target.value)}
          required
        />
        {erreurs.nom && <p className="error">{erreurs.nom}</p>}

        <label htmlFor="prenom">Prénom :</label>
        <input
          id="prenom"
          type="text"
          value={prenom}
          onChange={(e) => setPrenom(e.target.value)}
          required
        />
        {erreurs.prenom && <p className="error">{erreurs.prenom}</p>}

        <label htmlFor="email">Email :</label>
        <input
          id="email"
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />
        {erreurs.email && <p className="error">{erreurs.email}</p>}

        <label htmlFor="telephone">Téléphone :</label>
        <input
          id="telephone"
          type="tel"
          value={telephone}
          onChange={(e) => setTelephone(e.target.value)}
          required
        />
        {erreurs.telephone && <p className="error">{erreurs.telephone}</p>}

        <label htmlFor="filiere">Filière :</label>
        <select
          id="filiere"
          value={filiere}
          onChange={(e) => setFiliere(e.target.value)}
          required
        >
          <option value="">Choisir une filière</option>
          <option value="GLSI">GLSI</option>
          <option value="LCS">LCS</option>
          <option value="LBC">LBC</option>
        </select>
        {erreurs.filiere && <p className="error">{erreurs.filiere}</p>}

        <label htmlFor="anneeEtude">Année d'étude :</label>
        <select
          id="anneeEtude"
          value={anneeEtude}
          onChange={(e) => setAnneeEtude(e.target.value)}
          required
        >
          <option value="">Choisir une année</option>
          <option value="1ère année">1ère année</option>
          <option value="2ème année">2ème année</option>
          <option value="3ème année">3ème année</option>
        </select>
        {erreurs.anneeEtude && <p className="error">{erreurs.anneeEtude}</p>}

        <label htmlFor="groupe">Groupe :</label>
        <select
          id="groupe"
          value={groupe}
          onChange={(e) => setGroupe(e.target.value)}
          required
        >
          <option value="">Choisir un groupe</option>
          <option value="GLSI 1">GLSI 1</option>
          <option value="GLSI 2">GLSI 2</option>
          <option value="LCS 1">LCS 1</option>
        </select>
        {erreurs.groupe && <p className="error">{erreurs.groupe}</p>}

        <label htmlFor="ville">Ville :</label>
        <input
          id="ville"
          type="text"
          value={ville}
          onChange={(e) => setVille(e.target.value)}
          required
        />
        {erreurs.ville && <p className="error">{erreurs.ville}</p>}

        <label htmlFor="image">Photo :</label>
        <input
          id="image"
          type="file"
          accept="image/*"
          onChange={handleImage}
        />

        {image && (
          <img src={image} alt="Aperçu étudiant" className="preview-image" />
        )}

        <button type="submit">
          {etudiantAModifier ? "Enregistrer les modifications" : "Ajouter"}
        </button>

      </form>
    </div>
  );
}

export default StudentForm;