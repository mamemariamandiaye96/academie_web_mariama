/**
 * @typedef {Object} Cours
 * @property {number} id
 * @property {string} code
 * @property {string} intitule
 * @property {number} credits
 */

/**
 * @typedef {Object} Filiere
 * @property {number} id
 * @property {string} code
 * @property {string} libelle
 */

/**
 * @typedef {Object} Etudiant
 * @property {number} id
 * @property {string} matricule
 * @property {string} nom
 * @property {string} prenom
 * @property {string} email
 * @property {string} dateNaissance
 * @property {number} filiereId
 * @property {string} filiereCode
 */

/**
 * @typedef {Object} Inscription
 * @property {number} id
 * @property {number} etudiantId
 * @property {string} coursCode
 * @property {string} anneeUniversitaire
 * @property {number|null} note
 */

/**
 * @typedef {Object} LigneReleve
 * @property {string} coursCode
 * @property {string} intitule
 * @property {number} credits
 * @property {string} anneeUniversitaire
 * @property {number|null} note
 */

/**
 * @typedef {Object} Releve
 * @property {string} matricule
 * @property {string} nom
 * @property {string} prenom
 * @property {LigneReleve[]} lignes
 * @property {number|null} moyenne
 */

/**
 * @template T
 * @typedef {Object} Page
 * @property {T[]} content
 * @property {{ size: number, number: number, totalElements: number, totalPages: number }} page
 */

/**
 * @typedef {Object} ProblemDetail
 * @property {string} [type]
 * @property {string} title
 * @property {number} status
 * @property {string} [detail]
 * @property {Record<string, string>} [erreurs]
 */

export {}
