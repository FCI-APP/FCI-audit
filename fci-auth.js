/**
 * FCI v1.0 - Module d'Authentification & Cloisonnement Deux Espaces (Siège / Régional)
 * Gestion interrégionale & Diffusion ciblée des planifications Siège -> Contrôleurs désignés.
 * Direction Contrôle Générale - Division Contrôle Permanent - Barid Al-Maghrib
 * Session volatile (sessionStorage uniquement) : fermer/quitter déconnecte automatiquement.
 */
(function () {
    const SESSION_KEY = 'fci_auth_session_v1';

    // Purge systématique de toute session persistante résiduelle dans localStorage
    try {
        localStorage.removeItem(SESSION_KEY);
    } catch (e) {}

    const FCI_USERS = [
        // ================= 7 COMPTES SIÈGE =================
        { username: 'admin-siege',      password: 'dcp@+2026',            fonction: 'Administrateur',       role: 'ADMIN',        region: 'SIEGE' },
        { username: 'directeur-001',    password: 'directeur@+2026',      fonction: 'Directeur',            role: 'DIRECTEUR',    region: 'SIEGE' },
        { username: 'chef service-001', password: 'chef service1@+2026',  fonction: 'Chef de service 1',    role: 'CHEF_SERVICE', region: 'SIEGE' },
        { username: 'chef service-002', password: 'chef service2@+2026',  fonction: 'Chef de service 2',    role: 'CHEF_SERVICE', region: 'SIEGE' },
        { username: 'chef service-003', password: 'chef service3@+2026',  fonction: 'Chef de service 3',    role: 'CHEF_SERVICE', region: 'SIEGE' },
        { username: 'chef service-004', password: 'chef service4@+2026',  fonction: 'Chef de service 4',    role: 'CHEF_SERVICE', region: 'SIEGE' },
        { username: 'chef service-005', password: 'chef service5@+2026',  fonction: 'Chef de service 5',    role: 'CHEF_SERVICE', region: 'SIEGE' },

        // ================= 34 COMPTES CONTRÔLEURS RÉGIONAUX =================
        // Casablanca (5)
        { username: 'CASA-001',         password: 'CASA1@+2026',          fonction: 'Contrôleur Casablanca', role: 'CONTROLEUR',  region: 'CASA' },
        { username: 'CASA-002',         password: 'CASA2@+2026',          fonction: 'Contrôleur Casablanca', role: 'CONTROLEUR',  region: 'CASA' },
        { username: 'CASA-003',         password: 'CASA3@+2026',          fonction: 'Contrôleur Casablanca', role: 'CONTROLEUR',  region: 'CASA' },
        { username: 'CASA-004',         password: 'CASA4@+2026',          fonction: 'Contrôleur Casablanca', role: 'CONTROLEUR',  region: 'CASA' },
        { username: 'CASA-005',         password: 'CASA5@+2026',          fonction: 'Contrôleur Casablanca', role: 'CONTROLEUR',  region: 'CASA' },

        // Settat (3)
        { username: 'SETTAT-001',       password: 'SETTAT1@+2026',        fonction: 'Contrôleur Settat',     role: 'CONTROLEUR',  region: 'SETTAT' },
        { username: 'SETTAT-002',       password: 'SETTAT2@+2026',        fonction: 'Contrôleur Settat',     role: 'CONTROLEUR',  region: 'SETTAT' },
        { username: 'SETTAT-003',       password: 'SETTAT3@+2026',        fonction: 'Contrôleur Settat',     role: 'CONTROLEUR',  region: 'SETTAT' },

        // Rabat (5)
        { username: 'RABAT-001',        password: 'RABAT1@+2026',         fonction: 'Contrôleur Rabat',      role: 'CONTROLEUR',  region: 'RABAT' },
        { username: 'RABAT-002',        password: 'RABAT2@+2026',         fonction: 'Contrôleur Rabat',      role: 'CONTROLEUR',  region: 'RABAT' },
        { username: 'RABAT-003',        password: 'RABAT3@+2026',         fonction: 'Contrôleur Rabat',      role: 'CONTROLEUR',  region: 'RABAT' },
        { username: 'RABAT-004',        password: 'RABAT4@+2026',         fonction: 'Contrôleur Rabat',      role: 'CONTROLEUR',  region: 'RABAT' },
        { username: 'RABAT-005',        password: 'RABAT5@+2026',         fonction: 'Contrôleur Rabat',      role: 'CONTROLEUR',  region: 'RABAT' },

        // Tanger (3)
        { username: 'TANGER-001',       password: 'TANGER1@+2026',        fonction: 'Contrôleur Tanger',     role: 'CONTROLEUR',  region: 'TANGER' },
        { username: 'TANGER-002',       password: 'TANGER2@+2026',        fonction: 'Contrôleur Tanger',     role: 'CONTROLEUR',  region: 'TANGER' },
        { username: 'TANGER-003',       password: 'TANGER3@+2026',        fonction: 'Contrôleur Tanger',     role: 'CONTROLEUR',  region: 'TANGER' },

        // Marrakech (3)
        { username: 'MARRAKECH-001',    password: 'MARRAKECH1@+2026',     fonction: 'Contrôleur Marrakech',  role: 'CONTROLEUR',  region: 'MARRAKECH' },
        { username: 'MARRAKECH-002',    password: 'MARRAKECH2@+2026',     fonction: 'Contrôleur Marrakech',  role: 'CONTROLEUR',  region: 'MARRAKECH' },
        { username: 'MARRAKECH-003',    password: 'MARRAKECH3@+2026',     fonction: 'Contrôleur Marrakech',  role: 'CONTROLEUR',  region: 'MARRAKECH' },

        // Agadir (3)
        { username: 'AGADIR-001',       password: 'AGADIR1@+2026',        fonction: 'Contrôleur Agadir',     role: 'CONTROLEUR',  region: 'AGADIR' },
        { username: 'AGADIR-002',       password: 'AGADIR2@+2026',        fonction: 'Contrôleur Agadir',     role: 'CONTROLEUR',  region: 'AGADIR' },
        { username: 'AGADIR-003',       password: 'AGADIR3@+2026',        fonction: 'Contrôleur Agadir',     role: 'CONTROLEUR',  region: 'AGADIR' },

        // Fès (3)
        { username: 'FES-001',          password: 'FES1@+2026',           fonction: 'Contrôleur Fès',        role: 'CONTROLEUR',  region: 'FES' },
        { username: 'FES-002',          password: 'FES2@+2026',           fonction: 'Contrôleur Fès',        role: 'CONTROLEUR',  region: 'FES' },
        { username: 'FES-003',          password: 'FES3@+2026',           fonction: 'Contrôleur Fès',        role: 'CONTROLEUR',  region: 'FES' },

        // Meknès (3)
        { username: 'MEKNES-001',       password: 'MEKNES1@+2026',        fonction: 'Contrôleur Meknès',     role: 'CONTROLEUR',  region: 'MEKNES' },
        { username: 'MEKNES-002',       password: 'MEKNES2@+2026',        fonction: 'Contrôleur Meknès',     role: 'CONTROLEUR',  region: 'MEKNES' },
        { username: 'MEKNES-003',       password: 'MEKNES3@+2026',        fonction: 'Contrôleur Meknès',     role: 'CONTROLEUR',  region: 'MEKNES' },

        // Laâyoune (3)
        { username: 'LAYOUNE-001',      password: 'LAYOUNE1@+2026',       fonction: 'Contrôleur Laâyoune',   role: 'CONTROLEUR',  region: 'LAAYOUNE' },
        { username: 'LAYOUNE-002',      password: 'LAYOUNE2@+2026',       fonction: 'Contrôleur Laâyoune',   role: 'CONTROLEUR',  region: 'LAAYOUNE' },
        { username: 'LAYOUNE-003',      password: 'LAYOUNE3@+2026',       fonction: 'Contrôleur Laâyoune',   role: 'CONTROLEUR',  region: 'LAAYOUNE' },

        // Oujda (3)
        { username: 'OUJDA-001',        password: 'OUJDA1@+2026',         fonction: 'Contrôleur Oujda',      role: 'CONTROLEUR',  region: 'OUEJDA' },
        { username: 'OUJDA-002',        password: 'OUJDA2@+2026',         fonction: 'Contrôleur Oujda',      role: 'CONTROLEUR',  region: 'OUEJDA' },
        { username: 'OUJDA-003',        password: 'OUJDA3@+2026',         fonction: 'Contrôleur Oujda',      role: 'CONTROLEUR',  region: 'OUEJDA' }
    ];

    const SIEGE_ROLES = new Set(['ADMIN', 'DIRECTEUR', 'CHEF_SERVICE']);
    const SIEGE_USERNAMES = new Set(
        FCI_USERS.filter(u => u.region === 'SIEGE').map(u => u.username.toLowerCase())
    );
    const SIEGE_FONCTIONS = new Set(
        FCI_USERS.filter(u => u.region === 'SIEGE').map(u => u.fonction.toLowerCase())
    );

    function normaliserRegion(val) {
        let reg = String(val || '').toUpperCase().trim();
        if (reg === 'OUJDA' || reg === 'OUJEDA') reg = 'OUEJDA';
        if (reg === 'LAYOUNE') reg = 'LAAYOUNE';
        if (reg === 'SIÈGE' || reg === 'SIÉGE') reg = 'SIEGE';
        return reg;
    }

    function getCurrentUser() {
        try {
            const raw = sessionStorage.getItem(SESSION_KEY);
            if (!raw) return null;
            const parsed = JSON.parse(raw);
            if (!parsed || !parsed.username) return null;
            return parsed;
        } catch (e) {
            return null;
        }
    }

    function isSiegeUser(user = getCurrentUser()) {
        if (!user) return false;
        return normaliserRegion(user.region) === 'SIEGE' || SIEGE_ROLES.has(String(user.role || '').toUpperCase());
    }

    function isAdmin(user = getCurrentUser()) {
        if (!user) return false;
        return String(user.role || '').toUpperCase() === 'ADMIN';
    }

    function isDirecteur(user = getCurrentUser()) {
        if (!user) return false;
        return String(user.role || '').toUpperCase() === 'DIRECTEUR' ||
               String(user.username || '').toLowerCase().trim() === 'directeur-001';
    }

    function isChefService(user = getCurrentUser()) {
        if (!user) return false;
        return String(user.role || '').toUpperCase() === 'CHEF_SERVICE';
    }

    function isControleur(user = getCurrentUser()) {
        if (!user) return false;
        return String(user.role || '').toUpperCase() === 'CONTROLEUR';
    }

    function getSpace(user = getCurrentUser()) {
        if (!user) return 'NONE';
        return isSiegeUser(user) ? 'SIEGE' : 'REGIONAL';
    }

    /**
     * Retourne la liste des comptes contrôleurs régionaux (sans mot de passe),
     * filtrée par région si un code région est fourni.
     * Si la région est 'SIEGE', retourne les 5 Chefs de service.
     */
    function getControllersByRegion(region = '') {
        const targetReg = normaliserRegion(region);
        if (targetReg === 'SIEGE') {
            return getChefsDeService();
        }
        return FCI_USERS
            .filter(u => u.role === 'CONTROLEUR' && (!targetReg || normaliserRegion(u.region) === targetReg))
            .map(u => ({
                username: u.username,
                fonction: u.fonction,
                region: normaliserRegion(u.region),
                role: u.role
            }));
    }

    /**
     * Retourne tous les comptes contrôleurs régionaux (34 comptes, toutes régions confondues).
     */
    function getAllControllers() {
        return FCI_USERS
            .filter(u => u.role === 'CONTROLEUR')
            .map(u => ({
                username: u.username,
                fonction: u.fonction,
                region: normaliserRegion(u.region),
                role: u.role
            }));
    }

    /**
     * Retourne tous les utilisateurs affectables à une mission (contrôleurs régionaux + chefs de service).
     */
    function getAllAssignableUsers() {
        return FCI_USERS
            .filter(u => u.role === 'CONTROLEUR' || u.role === 'CHEF_SERVICE')
            .map(u => ({
                username: u.username,
                fonction: u.fonction,
                region: normaliserRegion(u.region),
                role: u.role
            }));
    }

    /**
     * Retourne tous les collaborateurs du Siège (7 comptes : Admin, Directeur, 5 Chefs de service).
     */
    function getSiegeUsers() {
        return FCI_USERS
            .filter(u => u.region === 'SIEGE' || SIEGE_ROLES.has(u.role))
            .map(u => ({
                username: u.username,
                fonction: u.fonction,
                region: 'SIEGE',
                role: u.role
            }));
    }

    /**
     * Retourne la liste des comptes Chefs de service du Siège (sans mot de passe)
     * pouvant effectuer des contrôles ou vérifications à la demande du Siège.
     */
    function getChefsDeService() {
        return FCI_USERS
            .filter(u => u.role === 'CHEF_SERVICE')
            .map(u => ({
                username: u.username,
                fonction: u.fonction,
                region: normaliserRegion(u.region || 'SIEGE'),
                role: u.role
            }));
    }

    /**
     * Détermine si un enregistrement (mission, constat FC, constat FV, planification)
     * appartient aux données internes du Siège.
     */
    function isRecordFromSiege(record) {
        if (!record || typeof record !== 'object') return false;

        // 1. Marqueur explicite d'espace
        const espace = String(record.espaceSaisie || record.espace || record.scope || '').toUpperCase().trim();
        if (espace === 'SIEGE') return true;
        if (espace === 'REGIONAL') return false;

        // 2. Région de l'auteur ou du contrôleur marquée SIEGE
        const auteurRegion = normaliserRegion(record.auteurRegion || record.controleurRegion || record.creeParRegion || '');
        if (auteurRegion === 'SIEGE') return true;

        // 3. Rôle de l'auteur appartenant au Siège
        const roleAuteur = String(record.creeParRole || record.auteurRole || record.role || '').toUpperCase().trim();
        if (SIEGE_ROLES.has(roleAuteur)) return true;

        // 4. Identifiant de l'auteur appartenant aux comptes Siège
        const candidatsIds = [
            record.creeParId,
            record.auteurId,
            record.controleurId,
            record.username,
            record.identifiant
        ].map(v => String(v || '').toLowerCase().trim()).filter(Boolean);

        if (candidatsIds.some(id => SIEGE_USERNAMES.has(id))) {
            return true;
        }

        // 5. Fallback rétroactif : nom/fonction d'un compte Siège dans controleur / controleurs / auteurFonction
        const candidatsTexte = [
            record.auteurFonction,
            record.controleur,
            Array.isArray(record.controleurs) ? record.controleurs.join(',') : record.controleurs
        ].map(v => String(v || '').toLowerCase().trim()).filter(Boolean);

        for (const txt of candidatsTexte) {
            for (const uSiege of SIEGE_USERNAMES) {
                if (txt.includes(uSiege)) return true;
            }
            for (const fSiege of SIEGE_FONCTIONS) {
                if (txt.includes(fSiege)) return true;
            }
        }

        // 6. Région cible marquée SIEGE
        if (normaliserRegion(record.region) === 'SIEGE') {
            return true;
        }

        return false;
    }

    /**
     * Vérifie si un enregistrement a été vidé/masqué individuellement pour un compte non-admin.
     * L'administrateur voit toujours tous les enregistrements présents en base (son vidage est global).
     */
    function isRecordHiddenForUser(record, user = getCurrentUser()) {
        if (!record || !user) return false;
        if (isAdmin(user)) return false;
        if (!Array.isArray(record.masquePar) || record.masquePar.length === 0) return false;
        const uKey = String(user.username || user.identifiant || '').trim().toLowerCase();
        if (!uKey) return false;
        return record.masquePar.some(id => String(id || '').trim().toLowerCase() === uKey);
    }

    /**
     * Règle d'accès spécifique aux lignes de planification (Feuille 2 - Fiche de Contrôle) :
     * - Tous les membres du Siège (7 comptes) voient toutes les planifications (Siège + Régions).
     * - Une planification émise par le Siège (planifiePar === 'SIEGE') n'est visible côté régional
     *   QUE par les contrôleurs nommément désignés dans controleursAssignes (ex. MARRAKECH-001).
     * - Une planification régionale standard est visible par les contrôleurs de la région concernée.
     */
    function canAccessPlanification(plan, user = getCurrentUser()) {
        if (!user || !plan) return false;
        if (isRecordHiddenForUser(plan, user)) return false;
        if (isSiegeUser(user)) return true;

        // Une planification issue du circuit de validation Siège n'est visible par les contrôleurs
        // qu'après sa diffusion officielle (statutWorkflow === 'DIFFUSEE').
        const wf = String(plan.statutWorkflow || '').toUpperCase().trim();
        if (wf && wf !== 'DIFFUSEE') {
            return false;
        }

        const userId = String(user.username || user.identifiant || '').toUpperCase().trim();
        const userRegion = normaliserRegion(user.region);
        const assignes = Array.isArray(plan.controleursAssignes)
            ? plan.controleursAssignes.map(c => String(c || '').toUpperCase().trim()).filter(Boolean)
            : [];
        const ctrlId = String(plan.controleurId || '').toUpperCase().trim();

        const isSiegePlan = String(plan.planifiePar || '').toUpperCase() === 'SIEGE' || isRecordFromSiege(plan);
        if (isSiegePlan) {
            return Boolean(userId) && (assignes.includes(userId) || ctrlId === userId);
        }

        if (!userRegion) return false;
        const targetRegion = normaliserRegion(plan.region || '');
        const homeRegion = normaliserRegion(plan.controleurRegion || plan.auteurRegion || '');

        return (Boolean(targetRegion) && targetRegion === userRegion) ||
               (Boolean(homeRegion) && homeRegion === userRegion) ||
               (Boolean(userId) && (assignes.includes(userId) || ctrlId === userId));
    }

    /**
     * Règle d'accès interrégionale pour les constats et missions exécutées :
     * - Espace Siège : accès global à toutes les données régionales et aux données internes du Siège.
     * - Données internes du Siège : exclusivement accessibles aux utilisateurs autorisés du Siège.
     * - Espace Régional : accès aux données de leur région d'affectation (y compris contrôles hors région)
     *   ET aux contrôles effectués dans leur région par d'autres contrôleurs régionaux.
     */
    function canAccessRecord(record, user = getCurrentUser()) {
        if (!user || !record) return false;
        if (isRecordHiddenForUser(record, user)) return false;

        if (isSiegeUser(user)) {
            return true;
        }

        if (isRecordFromSiege(record)) {
            return false;
        }

        const userRegion = normaliserRegion(user.region);
        if (!userRegion) return false;

        const targetRegion = normaliserRegion(record.region || '');
        const homeRegion = normaliserRegion(
            record.controleurRegion || record.auteurRegion || record.creeParRegion || ''
        );

        return (Boolean(targetRegion) && targetRegion === userRegion) ||
               (Boolean(homeRegion) && homeRegion === userRegion);
    }

    function filterVisibleRecords(records, user = getCurrentUser()) {
        if (!Array.isArray(records)) return [];
        if (!user) return [];
        if (isSiegeUser(user)) return records.filter(item => !isRecordHiddenForUser(item, user));
        return records.filter(item => canAccessRecord(item, user));
    }

    function filterNotifications(notifications, user = getCurrentUser()) {
        if (!Array.isArray(notifications) || !user) return [];
        const siege = isSiegeUser(user);
        const userId = String(user.username || user.identifiant || '').toUpperCase().trim();
        return notifications.filter(n => {
            if (!n) return false;
            if (isRecordHiddenForUser(n, user)) return false;
            const dest = String(n.destinataires || 'SIEGE').toUpperCase().trim();
            if (dest === 'SIEGE') return siege;
            if (dest === 'TOUS') return true;
            if (Array.isArray(n.destinatairesIds)) {
                return n.destinatairesIds.some(id => String(id || '').toUpperCase().trim() === userId);
            }
            return siege;
        });
    }

    function filterDatabase(db, user = getCurrentUser()) {
        const safeDb = (db && typeof db === 'object') ? db : {};
        const siege = isSiegeUser(user);
        const rawCamps = Array.isArray(safeDb.campagnesPlanification) ? safeDb.campagnesPlanification : [];
        return {
            ...safeDb,
            missions: filterVisibleRecords(safeDb.missions || [], user),
            constatsControle: filterVisibleRecords(safeDb.constatsControle || [], user),
            constatsEncaisses: filterVisibleRecords(safeDb.constatsEncaisses || [], user),
            planifications: (safeDb.planifications || []).filter(p => canAccessPlanification(p, user)),
            campagnesPlanification: siege ? rawCamps.filter(c => !isRecordHiddenForUser(c, user)) : [],
            notifications: filterNotifications(safeDb.notifications || [], user)
        };
    }

    function tagRecordWithSpace(record, user = getCurrentUser()) {
        if (!record || typeof record !== 'object') return record;
        if (!user) return record;

        const siege = isSiegeUser(user);
        const userReg = normaliserRegion(user.region);
        const targetReg = normaliserRegion(record.region || '');
        const homeReg = normaliserRegion(record.controleurRegion || record.auteurRegion || userReg);

        return {
            ...record,
            espaceSaisie: siege ? 'SIEGE' : 'REGIONAL',
            auteurId: record.auteurId || user.identifiant || user.username,
            auteurFonction: record.auteurFonction || user.fonction || '',
            auteurRole: record.auteurRole || user.role || '',
            auteurRegion: homeReg,
            controleurRegion: homeReg,
            creeParId: record.creeParId || user.identifiant || user.username,
            creeParRole: record.creeParRole || user.role || '',
            region: targetReg || (siege ? 'SIEGE' : userReg)
        };
    }

    // =========================================================================
    // GESTION DES ACCÈS / LICENCES — FIREBASE FIRESTORE (fci-audit-auth)
    // Exception permanente : admin-siege (exclu de la gestion des 40 comptes)
    // État par défaut des 40 comptes collaborateurs : Désactivé (fail-closed)
    // =========================================================================

    const FIREBASE_CONFIG = {
        apiKey: "AIzaSyCNf8cxY2IX4iQA5QkvFhd3YgrLloB9CxY",
        authDomain: "fci-audit-auth.firebaseapp.com",
        projectId: "fci-audit-auth",
        storageBucket: "fci-audit-auth.firebasestorage.app",
        messagingSenderId: "270808708",
        appId: "1:270808708:web:cf9ed710bb843ada7534d1"
    };
    const FIREBASE_ADMIN_UID = 'Ma7nq1ZbgxQpGeLczBPEZApWRMr1';
    const FIREBASE_ADMIN_UIDS = ['Ma7nq1ZbgxQpGeLczBPEZApWRMr1', 'p0EWIjwjCSMdROeJayVMpaF1Tf92'];
    const LICENSE_COLLECTION = 'access_licenses';
    const DEFAULT_COLLAB_ACTIVE = false;
    const FIREBASE_ADMIN_SESSION_KEY = 'fci_firebase_admin_session_v1';
    const FIREBASE_ADMIN_EMAIL_KEY = 'fci_firebase_admin_email';
    const ACCESS_DENIED_NOTICE_KEY = 'fci_access_denied_msg';
    const LICENSE_CHECK_INTERVAL_MS = 20000;
    const LICENSE_FETCH_TIMEOUT_MS = 8000;

    const BLOCKED_ACCOUNT_MESSAGE = "Votre compte n'est actuellement pas autorisé à accéder à l'application. Veuillez contacter l'administrateur pour demander son activation.";
    const SERVICE_UNAVAILABLE_MESSAGE = "Le service de vérification des accès est temporairement indisponible. L'accès ne peut pas être accordé par défaut. Veuillez vérifier votre connexion et réessayer.";

    const FIRESTORE_BASE_URL = `https://firestore.googleapis.com/v1/projects/${FIREBASE_CONFIG.projectId}/databases/(default)/documents`;
    const IDENTITY_TOOLKIT_SIGNIN_URL = `https://identitytoolkit.googleapis.com/v1/accounts:signInWithPassword?key=${encodeURIComponent(FIREBASE_CONFIG.apiKey)}`;
    const SECURE_TOKEN_REFRESH_URL = `https://securetoken.googleapis.com/v1/token?key=${encodeURIComponent(FIREBASE_CONFIG.apiKey)}`;

    const REGION_DISPLAY_LABELS = {
        SIEGE: 'Siège',
        CASA: 'Région Casablanca',
        SETTAT: 'Région Settat',
        RABAT: 'Région Rabat',
        TANGER: 'Région Tanger',
        MARRAKECH: 'Région Marrakech',
        AGADIR: 'Région Agadir',
        FES: 'Région Fès',
        MEKNES: 'Région Meknès',
        LAAYOUNE: 'Région Laâyoune',
        OUEJDA: 'Région Oujda'
    };

    function toLicenseDocId(username) {
        return String(username || '').trim().toLowerCase().replace(/\s+/g, '_').replace(/[^a-z0-9_-]/g, '_');
    }

    function getAffectationLabel(region) {
        const key = normaliserRegion(region);
        return REGION_DISPLAY_LABELS[key] || region || 'Région';
    }

    /**
     * Retourne strictement les 40 comptes collaborateurs gérés (admin-siege exclu, AUCUN mot de passe).
     */
    function getManagedAccounts() {
        return FCI_USERS
            .filter(u => u.role !== 'ADMIN')
            .map((u, idx) => ({
                num: idx + 1,
                docId: toLicenseDocId(u.username),
                username: u.username,
                fonction: u.fonction,
                role: u.role,
                region: u.region,
                affectation: getAffectationLabel(u.region),
                espace: u.region === 'SIEGE' ? 'Siège' : 'Région'
            }));
    }

    function getManagedAccountByUsername(username) {
        const clean = String(username || '').trim().toLowerCase();
        return getManagedAccounts().find(a => a.username.toLowerCase() === clean) || null;
    }

    async function fetchWithTimeout(url, options = {}, timeoutMs = LICENSE_FETCH_TIMEOUT_MS) {
        const controller = typeof AbortController !== 'undefined' ? new AbortController() : null;
        const timer = controller ? setTimeout(() => controller.abort(), timeoutMs) : null;
        try {
            const resp = await fetch(url, {
                cache: 'no-store',
                ...options,
                signal: controller ? controller.signal : undefined
            });
            return resp;
        } finally {
            if (timer) clearTimeout(timer);
        }
    }

    function parseFirestoreLicenseDoc(docJson) {
        const f = docJson && docJson.fields ? docJson.fields : {};
        const active = f.active && typeof f.active.booleanValue === 'boolean'
            ? f.active.booleanValue
            : DEFAULT_COLLAB_ACTIVE;
        const updatedAt = f.updatedAt && f.updatedAt.stringValue ? f.updatedAt.stringValue : null;
        const updatedBy = f.updatedBy && f.updatedBy.stringValue ? f.updatedBy.stringValue : null;
        return { active, updatedAt, updatedBy };
    }

    /**
     * Vérifie l'état de licence d'un compte collaborateur directement dans Firebase Firestore.
     * - Compte Administrateur : toujours autorisé (exception permanente, sans requête).
     * - Document absent (404) : traité comme Désactivé (DEFAULT_COLLAB_ACTIVE = false).
     * - Indisponibilité réseau / erreur serveur : fail-closed (ok: false, active: false).
     */
    async function checkAccountLicense(username) {
        const cleanUser = String(username || '').trim();
        const userRec = FCI_USERS.find(u => u.username.toLowerCase() === cleanUser.toLowerCase());
        if (userRec && userRec.role === 'ADMIN') {
            return { ok: true, active: true, adminExempt: true, exists: true, updatedAt: null, updatedBy: null };
        }
        const docId = toLicenseDocId(userRec ? userRec.username : cleanUser);
        if (!docId) {
            return { ok: true, active: false, exists: false, updatedAt: null, updatedBy: null };
        }

        const url = `${FIRESTORE_BASE_URL}/${LICENSE_COLLECTION}/${encodeURIComponent(docId)}`;
        try {
            const resp = await fetchWithTimeout(url, { method: 'GET' });
            if (resp.status === 404) {
                return { ok: true, active: DEFAULT_COLLAB_ACTIVE, exists: false, updatedAt: null, updatedBy: null };
            }
            if (resp.ok) {
                const json = await resp.json();
                const parsed = parseFirestoreLicenseDoc(json);
                return { ok: true, active: parsed.active, exists: true, updatedAt: parsed.updatedAt, updatedBy: parsed.updatedBy };
            }
            return {
                ok: false,
                active: false,
                unavailable: true,
                status: resp.status,
                message: SERVICE_UNAVAILABLE_MESSAGE
            };
        } catch (err) {
            return {
                ok: false,
                active: false,
                unavailable: true,
                error: err && err.message ? err.message : 'Network error',
                message: SERVICE_UNAVAILABLE_MESSAGE
            };
        }
    }

    // --- Session volatile Firebase Admin (pour écriture/liste sécurisée par firestore.rules) ---

    function getFirebaseAdminSession() {
        try {
            const raw = sessionStorage.getItem(FIREBASE_ADMIN_SESSION_KEY);
            if (!raw) return null;
            const parsed = JSON.parse(raw);
            if (!parsed || !parsed.idToken || !parsed.uid) return null;
            return parsed;
        } catch (e) {
            return null;
        }
    }

    function saveFirebaseAdminSession(data) {
        try {
            sessionStorage.setItem(FIREBASE_ADMIN_SESSION_KEY, JSON.stringify(data));
            if (data && data.email) {
                localStorage.setItem(FIREBASE_ADMIN_EMAIL_KEY, data.email);
            }
        } catch (e) {}
    }

    function clearFirebaseAdminSession() {
        try {
            sessionStorage.removeItem(FIREBASE_ADMIN_SESSION_KEY);
        } catch (e) {}
    }

    function getSavedFirebaseAdminEmail() {
        try {
            return localStorage.getItem(FIREBASE_ADMIN_EMAIL_KEY) || '';
        } catch (e) {
            return '';
        }
    }

    async function ensureValidAdminIdToken() {
        const curUser = getCurrentUser();
        if (!curUser || !isAdmin(curUser)) {
            throw new Error("Accès refusé : opération réservée exclusivement à l'administrateur.");
        }
        const sess = getFirebaseAdminSession();
        if (!sess || !sess.idToken) {
            throw new Error("Session Administrateur Firebase non déverrouillée.");
        }
        if (Date.now() < (sess.expiresAt || 0) - 60000) {
            return sess.idToken;
        }
        if (!sess.refreshToken) {
            clearFirebaseAdminSession();
            throw new Error("Session Firebase expirée. Veuillez vous réauthentifier.");
        }
        const resp = await fetchWithTimeout(SECURE_TOKEN_REFRESH_URL, {
            method: 'POST',
            headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
            body: `grant_type=refresh_token&refresh_token=${encodeURIComponent(sess.refreshToken)}`
        });
        if (!resp.ok) {
            clearFirebaseAdminSession();
            throw new Error("Session Firebase expirée. Veuillez vous réauthentifier.");
        }
        const refreshed = await resp.json();
        const updated = {
            ...sess,
            idToken: refreshed.id_token,
            refreshToken: refreshed.refresh_token || sess.refreshToken,
            expiresAt: Date.now() + (Number(refreshed.expires_in || 3600) * 1000)
        };
        saveFirebaseAdminSession(updated);
        return updated.idToken;
    }

    async function signInFirebaseAdmin(emailInput, passwordInput) {
        const curUser = getCurrentUser();
        if (!curUser || !isAdmin(curUser)) {
            return { success: false, message: "Accès refusé : authentification réservée à l'administrateur." };
        }
        const email = String(emailInput || '').trim();
        const password = String(passwordInput || '');
        if (!email || !password) {
            return { success: false, message: "Veuillez saisir votre adresse e-mail et votre mot de passe Administrateur Firebase." };
        }
        try {
            const resp = await fetchWithTimeout(IDENTITY_TOOLKIT_SIGNIN_URL, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ email, password, returnSecureToken: true })
            });
            const data = await resp.json().catch(() => ({}));
            if (!resp.ok) {
                const errCode = data && data.error && data.error.message ? data.error.message : '';
                if (/INVALID_LOGIN_CREDENTIALS|INVALID_PASSWORD|EMAIL_NOT_FOUND|INVALID_EMAIL/i.test(errCode)) {
                    return { success: false, message: "Adresse e-mail ou mot de passe Administrateur Firebase incorrect." };
                }
                if (/TOO_MANY_ATTEMPTS/i.test(errCode)) {
                    return { success: false, message: "Trop de tentatives. Veuillez patienter quelques instants avant de réessayer." };
                }
                return { success: false, message: `Échec de l'authentification Firebase (${errCode || resp.status}).` };
            }

            // Vérification stricte de l'identité Administrateur (UID ou document utilisateurs/{uid})
            let isAuthorizedAdmin = FIREBASE_ADMIN_UIDS.includes(data.localId);
            if (!isAuthorizedAdmin && data.localId && data.idToken) {
                try {
                    const checkDocResp = await fetchWithTimeout(
                        `${FIRESTORE_BASE_URL}/utilisateurs/${encodeURIComponent(data.localId)}`,
                        { method: 'GET', headers: { Authorization: `Bearer ${data.idToken}` } }
                    );
                    if (checkDocResp.ok) {
                        const docJson = await checkDocResp.json();
                        const f = docJson.fields || {};
                        if (f.role?.stringValue === 'ADMIN' && f.actif?.booleanValue === true) {
                            isAuthorizedAdmin = true;
                        }
                    }
                } catch (e) {}
            }

            if (!isAuthorizedAdmin) {
                clearFirebaseAdminSession();
                return { success: false, message: "Ce compte Firebase n'est pas autorisé comme Administrateur FCI." };
            }

            const sessionObj = {
                uid: data.localId,
                email: data.email || email,
                idToken: data.idToken,
                refreshToken: data.refreshToken || '',
                expiresAt: Date.now() + (Number(data.expiresIn || 3600) * 1000)
            };
            saveFirebaseAdminSession(sessionObj);
            return { success: true, email: sessionObj.email, uid: sessionObj.uid };
        } catch (err) {
            return { success: false, message: SERVICE_UNAVAILABLE_MESSAGE };
        }
    }

    async function fetchAllManagedLicenses() {
        const curUser = getCurrentUser();
        if (!curUser || !isAdmin(curUser)) {
            throw new Error("Accès refusé : liste réservée à l'administrateur.");
        }
        const accounts = getManagedAccounts();
        const adminSess = getFirebaseAdminSession();
        const remoteMap = {};

        if (adminSess && adminSess.idToken) {
            const idToken = await ensureValidAdminIdToken();
            const resp = await fetchWithTimeout(`${FIRESTORE_BASE_URL}/${LICENSE_COLLECTION}?pageSize=100`, {
                method: 'GET',
                headers: { Authorization: `Bearer ${idToken}` }
            });
            if (resp.status === 401 || resp.status === 403) {
                clearFirebaseAdminSession();
                throw new Error(
                    resp.status === 403
                        ? "Accès refusé par les Règles Firestore (403 PERMISSION_DENIED sur access_licenses). Vérifiez que les Règles Firestore contenant votre UID sont bien publiées dans Firebase → Firestore → Règles."
                        : "Session Firebase expirée (401). Veuillez déverrouiller à nouveau."
                );
            }
            if (!resp.ok) {
                throw new Error(`Erreur Firestore (${resp.status}) lors de la lecture des licences.`);
            }
            const json = await resp.json();
            const docs = Array.isArray(json.documents) ? json.documents : [];
            docs.forEach(doc => {
                const nameParts = String(doc.name || '').split('/');
                const docId = decodeURIComponent(nameParts[nameParts.length - 1] || '');
                if (docId) {
                    const parsed = parseFirestoreLicenseDoc(doc);
                    remoteMap[docId] = { ...parsed, synced: true };
                }
            });
        } else {
            // Lecture unitaire en aperçu (lecture seule tant que l'admin n'a pas déverrouillé l'écriture)
            const results = await Promise.all(accounts.map(acc => checkAccountLicense(acc.username)));
            results.forEach((res, i) => {
                if (res.ok) {
                    remoteMap[accounts[i].docId] = {
                        active: res.active,
                        updatedAt: res.updatedAt,
                        updatedBy: res.updatedBy,
                        synced: res.exists
                    };
                }
            });
        }

        return accounts.map(acc => {
            const st = remoteMap[acc.docId];
            return {
                ...acc,
                active: st ? Boolean(st.active) : DEFAULT_COLLAB_ACTIVE,
                syncedInFirestore: Boolean(st && st.synced),
                updatedAt: st ? st.updatedAt : null,
                updatedBy: st ? st.updatedBy : null
            };
        });
    }

    async function setAccountLicense(username, targetActive) {
        const curUser = getCurrentUser();
        if (!curUser || !isAdmin(curUser)) {
            throw new Error("Opération refusée : seul l'administrateur peut modifier les accès.");
        }
        const acc = getManagedAccountByUsername(username);
        if (!acc) {
            throw new Error("Compte introuvable ou exclu de la gestion des licences (le compte Administrateur ne peut pas être modifié).");
        }
        const idToken = await ensureValidAdminIdToken();
        const nowIso = new Date().toISOString();
        const body = {
            fields: {
                username: { stringValue: acc.username },
                fonction: { stringValue: acc.fonction },
                role: { stringValue: acc.role },
                region: { stringValue: acc.region },
                affectation: { stringValue: acc.affectation },
                active: { booleanValue: Boolean(targetActive) },
                updatedAt: { stringValue: nowIso },
                updatedBy: { stringValue: curUser.username }
            }
        };

        const url = `${FIRESTORE_BASE_URL}/${LICENSE_COLLECTION}/${encodeURIComponent(acc.docId)}`;
        const resp = await fetchWithTimeout(url, {
            method: 'PATCH',
            headers: {
                Authorization: `Bearer ${idToken}`,
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(body)
        });

        if (resp.status === 401 || resp.status === 403) {
            throw new Error("Modification refusée par les règles de sécurité Firestore (PERMISSION_DENIED).");
        }
        if (!resp.ok) {
            throw new Error(`Erreur Firestore (${resp.status}) lors de l'enregistrement.`);
        }
        return {
            success: true,
            username: acc.username,
            docId: acc.docId,
            active: Boolean(targetActive),
            updatedAt: nowIso,
            updatedBy: curUser.username
        };
    }

    async function initializeMissingLicenses(onProgress) {
        const list = await fetchAllManagedLicenses();
        const missing = list.filter(item => !item.syncedInFirestore);
        let done = 0;
        for (const item of missing) {
            await setAccountLicense(item.username, DEFAULT_COLLAB_ACTIVE);
            done++;
            if (typeof onProgress === 'function') {
                try { onProgress(done, missing.length, item.username); } catch (e) {}
            }
        }
        return { initialized: done, total: list.length };
    }

    async function setAllManagedLicenses(targetActive, onProgress) {
        const accounts = getManagedAccounts();
        let done = 0;
        for (const acc of accounts) {
            await setAccountLicense(acc.username, Boolean(targetActive));
            done++;
            if (typeof onProgress === 'function') {
                try { onProgress(done, accounts.length, acc.username); } catch (e) {}
            }
        }
        return { updated: done, active: Boolean(targetActive) };
    }

    // =========================================================================
    // AUTHENTIFICATION & CRÉATION DE SESSION
    // =========================================================================

    function verifyCredentials(usernameInput, passwordInput) {
        const cleanUser = String(usernameInput || '').trim();
        const cleanPass = String(passwordInput || '').trim();
        return FCI_USERS.find(
            u => u.username.toLowerCase() === cleanUser.toLowerCase() && u.password === cleanPass
        ) || null;
    }

    function createSessionForUser(found) {
        const espace = found.region === 'SIEGE' ? 'SIEGE' : 'REGIONAL';
        const sessionData = {
            username: found.username,
            identifiant: found.username,
            fonction: found.fonction,
            role: found.role,
            region: found.region,
            espace: espace,
            loginTime: new Date().toISOString()
        };
        try {
            localStorage.removeItem(SESSION_KEY);
            sessionStorage.removeItem(ACCESS_DENIED_NOTICE_KEY);
        } catch (e) {}
        sessionStorage.setItem(SESSION_KEY, JSON.stringify(sessionData));
        return sessionData;
    }

    function login(usernameInput, passwordInput) {
        const found = verifyCredentials(usernameInput, passwordInput);
        if (!found) {
            return { success: false, code: 'INVALID_CREDENTIALS', message: "Nom d'utilisateur ou mot de passe incorrect." };
        }
        const sessionData = createSessionForUser(found);
        return { success: true, user: sessionData };
    }

    /**
     * Connexion complète avec contrôle de licence Firebase Firestore :
     * 1. Vérifie d'abord les identifiants.
     * 2. Exception permanente pour admin-siege (accès direct sans contrôle de licence).
     * 3. Pour les 40 comptes collaborateurs : contrôle Firestore obligatoire (fail-closed).
     */
    async function loginAsync(usernameInput, passwordInput) {
        const found = verifyCredentials(usernameInput, passwordInput);
        if (!found) {
            return { success: false, code: 'INVALID_CREDENTIALS', message: "Nom d'utilisateur ou mot de passe incorrect." };
        }

        // Règle particulière Administrateur : toujours actif, jamais soumis au contrôle de licence
        if (found.role === 'ADMIN') {
            const sessionData = createSessionForUser(found);
            return { success: true, user: sessionData, adminExempt: true };
        }

        const licenseRes = await checkAccountLicense(found.username);
        if (!licenseRes.ok) {
            return {
                success: false,
                code: 'SERVICE_UNAVAILABLE',
                unavailable: true,
                message: licenseRes.message || SERVICE_UNAVAILABLE_MESSAGE
            };
        }

        if (!licenseRes.active) {
            return {
                success: false,
                code: 'ACCOUNT_DISABLED',
                disabled: true,
                message: BLOCKED_ACCOUNT_MESSAGE
            };
        }

        const sessionData = createSessionForUser(found);
        return { success: true, user: sessionData, license: licenseRes };
    }

    function logout(deniedMessage) {
        try {
            sessionStorage.removeItem(SESSION_KEY);
            sessionStorage.removeItem(FIREBASE_ADMIN_SESSION_KEY);
            localStorage.removeItem(SESSION_KEY);
            if (deniedMessage) {
                sessionStorage.setItem(ACCESS_DENIED_NOTICE_KEY, String(deniedMessage));
            }
        } catch (e) {}
        window.location.replace('login.html');
    }

    function consumeAccessDeniedNotice() {
        try {
            const msg = sessionStorage.getItem(ACCESS_DENIED_NOTICE_KEY);
            if (msg) {
                sessionStorage.removeItem(ACCESS_DENIED_NOTICE_KEY);
                return msg;
            }
        } catch (e) {}
        return '';
    }

    // =========================================================================
    // GARDE DE SESSION TEMPS RÉEL (FAIL-CLOSED) & INJECTION MENU ADMIN
    // =========================================================================

    function injectPrehideStyle() {
        if (document.getElementById('fciLicensePrehideStyle')) return;
        try {
            const style = document.createElement('style');
            style.id = 'fciLicensePrehideStyle';
            style.textContent = 'body > *:not(#fciLicenseGuardOverlay) { visibility: hidden !important; }';
            (document.head || document.documentElement).appendChild(style);
        } catch (e) {}
    }

    function removePrehideStyle() {
        const s = document.getElementById('fciLicensePrehideStyle');
        if (s && s.parentNode) s.parentNode.removeChild(s);
    }

    function showGuardOverlay(mode, message, retryCallback) {
        let overlay = document.getElementById('fciLicenseGuardOverlay');
        if (!overlay) {
            overlay = document.createElement('div');
            overlay.id = 'fciLicenseGuardOverlay';
            overlay.style.cssText = [
                'position:fixed', 'inset:0', 'z-index:2147483647',
                'background:linear-gradient(135deg,#002244 0%,#003366 100%)',
                'display:flex', 'align-items:center', 'justify-content:center',
                'padding:24px', 'font-family:"Plus Jakarta Sans",system-ui,sans-serif',
                'color:#FFFFFF', 'visibility:visible'
            ].join(';');
            (document.body || document.documentElement).appendChild(overlay);
        }

        if (mode === 'loading') {
            overlay.innerHTML = `
                <div style="background:#FFFFFF;color:#1E293B;max-width:440px;width:100%;border-radius:12px;padding:28px;text-align:center;box-shadow:0 20px 50px rgba(0,0,0,0.35);border-top:5px solid #EAAA00;">
                    <div style="font-size:1.8rem;color:#003366;margin-bottom:12px;">
                        <i class="fa-solid fa-shield-halved"></i>
                    </div>
                    <h2 style="font-size:1.05rem;font-weight:800;color:#003366;margin-bottom:8px;">Vérification de l'autorisation d'accès...</h2>
                    <p style="font-size:0.84rem;color:#64748B;line-height:1.5;">Contrôle sécurisé de votre compte en cours. Veuillez patienter.</p>
                </div>`;
        } else {
            overlay.innerHTML = `
                <div style="background:#FFFFFF;color:#1E293B;max-width:480px;width:100%;border-radius:12px;padding:28px;text-align:center;box-shadow:0 20px 50px rgba(0,0,0,0.35);border-top:5px solid #DC2626;">
                    <div style="font-size:2rem;color:#DC2626;margin-bottom:12px;">
                        <i class="fa-solid fa-triangle-exclamation"></i>
                    </div>
                    <h2 style="font-size:1.08rem;font-weight:800;color:#991B1B;margin-bottom:10px;">Vérification des accès indisponible</h2>
                    <p style="font-size:0.86rem;color:#334155;line-height:1.6;margin-bottom:20px;">${String(message || SERVICE_UNAVAILABLE_MESSAGE)}</p>
                    <div style="display:flex;gap:10px;justify-content:center;flex-wrap:wrap;">
                        <button type="button" id="btnFciRetryLicense" style="padding:10px 18px;border:none;border-radius:7px;background:#003366;color:#FFFFFF;font-family:inherit;font-size:0.85rem;font-weight:700;cursor:pointer;">
                            Réessayer
                        </button>
                        <button type="button" id="btnFciBackLogin" style="padding:10px 18px;border:1px solid #CBD5E1;border-radius:7px;background:#F8FAFC;color:#334155;font-family:inherit;font-size:0.85rem;font-weight:700;cursor:pointer;">
                            Retour à la connexion
                        </button>
                    </div>
                </div>`;
            const btnRetry = document.getElementById('btnFciRetryLicense');
            const btnBack = document.getElementById('btnFciBackLogin');
            if (btnRetry && typeof retryCallback === 'function') {
                btnRetry.addEventListener('click', () => {
                    showGuardOverlay('loading');
                    retryCallback();
                });
            }
            if (btnBack) {
                btnBack.addEventListener('click', () => logout());
            }
        }
    }

    function removeGuardOverlay() {
        removePrehideStyle();
        const overlay = document.getElementById('fciLicenseGuardOverlay');
        if (overlay && overlay.parentNode) overlay.parentNode.removeChild(overlay);
    }

    function injecterProfilSidebar(user) {
        const sidebar = document.querySelector('.sidebar');
        if (!sidebar || document.getElementById('fciUserSessionBox')) return;

        const footer = sidebar.querySelector('.sidebar-footer');
        const box = document.createElement('div');
        box.id = 'fciUserSessionBox';
        box.style.cssText = [
            'margin: 10px 12px;',
            'padding: 10px 12px;',
            'background: rgba(0, 0, 0, 0.28);',
            'border: 1px solid rgba(234, 170, 0, 0.45);',
            'border-radius: 6px;',
            'color: #FFFFFF;',
            'font-size: 0.76rem;',
            'line-height: 1.4;'
        ].join('');

        const badgePerimetre = isSiegeUser(user)
            ? '<span style="display:inline-block;margin-top:4px;padding:2px 7px;border-radius:4px;background:#EAAA00;color:#002244;font-weight:800;font-size:0.68rem;">ESPACE SIÈGE · VISIBILITÉ GLOBALE</span>'
            : `<span style="display:inline-block;margin-top:4px;padding:2px 7px;border-radius:4px;background:#0284C7;color:#FFFFFF;font-weight:800;font-size:0.68rem;">ESPACE RÉGIONAL · ${user.region}</span>`;

        box.innerHTML = `
            <div style="display:flex;align-items:center;gap:7px;font-weight:800;color:#FDE68A;">
                <i class="fa-solid fa-user-shield"></i>
                <span>${user.username}</span>
            </div>
            <div style="color:rgba(255,255,255,0.85);font-size:0.72rem;margin-top:2px;">${user.fonction}</div>
            <div>${badgePerimetre}</div>
            <button type="button" id="btnFciLogout" style="margin-top:9px;width:100%;padding:6px 10px;border:none;border-radius:5px;background:#DC2626;color:#FFFFFF;font-family:inherit;font-size:0.74rem;font-weight:700;cursor:pointer;display:flex;align-items:center;justify-content:center;gap:6px;">
                <i class="fa-solid fa-right-from-bracket"></i> Déconnexion
            </button>
        `;

        if (footer) {
            sidebar.insertBefore(box, footer);
        } else {
            sidebar.appendChild(box);
        }

        document.getElementById('btnFciLogout').addEventListener('click', () => logout());
    }

    /**
     * Injecte dynamiquement le lien « 8. Gestion des accès » dans le menu latéral
     * EXCLUSIVEMENT pour l'administrateur (sans modifier aucune des 7 feuilles HTML existantes).
     */
    function injecterLienGestionAccesAdmin(user) {
        if (!user || !isAdmin(user)) return;
        try {
            if (document.querySelector('.sidebar a[href="GestionAcces.html"]')) return;
            const guideLink = document.querySelector('.sidebar a[href="GuideUtilisation.html"]');
            const navList = guideLink ? guideLink.closest('ul') : document.querySelector('.sidebar ul');
            if (!navList) return;

            const li = document.createElement('li');
            if (window.location.pathname.toLowerCase().endsWith('gestionacces.html')) {
                li.className = 'active';
            }
            li.innerHTML = `<a href="GestionAcces.html" data-fci-admin-only="true"><span>8. Gestion des accès</span><span class="badge-status badge-active badge-actif" style="background:#EAAA00;color:#002244;font-weight:800;">Admin</span></a>`;
            navList.appendChild(li);
        } catch (e) {}
    }

    function masquerPagesAdminSiNonAdmin(user) {
        if (!user || isAdmin(user)) return;
        try {
            const links = document.querySelectorAll('.sidebar a[href]');
            links.forEach(a => {
                const href = String(a.getAttribute('href') || '').trim().toLowerCase();
                if (
                    href === 'index.html' || href.endsWith('/index.html') ||
                    href === 'gestionacces.html' || href.endsWith('/gestionacces.html')
                ) {
                    const li = a.closest('li');
                    if (li) {
                        li.remove();
                    } else {
                        a.remove();
                    }
                }
            });
        } catch (e) {}
    }

    let licenseMonitorTimer = null;
    let licenseCheckInFlight = false;

    async function enforceCollaboratorLicense(user, isInitial) {
        if (!user || isAdmin(user)) return true;
        if (licenseCheckInFlight) return true;
        licenseCheckInFlight = true;
        try {
            const res = await checkAccountLicense(user.username);
            if (!res.ok) {
                injectPrehideStyle();
                showGuardOverlay('unavailable', res.message || SERVICE_UNAVAILABLE_MESSAGE, () => {
                    enforceCollaboratorLicense(user, isInitial);
                });
                return false;
            }
            if (!res.active) {
                injectPrehideStyle();
                logout(BLOCKED_ACCOUNT_MESSAGE);
                return false;
            }
            removeGuardOverlay();
            return true;
        } finally {
            licenseCheckInFlight = false;
        }
    }

    function startCollaboratorLicenseMonitor(user) {
        if (!user || isAdmin(user)) return;
        if (licenseMonitorTimer) clearInterval(licenseMonitorTimer);
        licenseMonitorTimer = setInterval(() => {
            if (getCurrentUser()) {
                enforceCollaboratorLicense(user, false);
            }
        }, LICENSE_CHECK_INTERVAL_MS);

        document.addEventListener('visibilitychange', () => {
            if (document.visibilityState === 'visible' && getCurrentUser()) {
                enforceCollaboratorLicense(user, false);
            }
        });
    }

    const pathLower = window.location.pathname.toLowerCase();
    const isLoginPage = pathLower.endsWith('login.html');
    const isReferentielPage = pathLower.endsWith('index.html') || pathLower.endsWith('/');
    const isGestionAccesPage = pathLower.endsWith('gestionacces.html');
    const currentUser = getCurrentUser();

    if (!isLoginPage && !currentUser) {
        window.location.replace('login.html');
    } else if (!isLoginPage && currentUser && (isReferentielPage || isGestionAccesPage) && !isAdmin(currentUser)) {
        injectPrehideStyle();
        window.location.replace('Planification.html');
    } else if (!isLoginPage && currentUser) {
        if (!isAdmin(currentUser)) {
            // Masquage immédiat avant affichage des données métier tant que Firestore n'a pas confirmé l'accès
            injectPrehideStyle();
        }
        document.addEventListener('DOMContentLoaded', async () => {
            masquerPagesAdminSiNonAdmin(currentUser);
            injecterLienGestionAccesAdmin(currentUser);
            injecterProfilSidebar(currentUser);

            if (isAdmin(currentUser)) {
                window.dispatchEvent(new CustomEvent('fci-auth-ready', { detail: currentUser }));
            } else {
                showGuardOverlay('loading');
                const allowed = await enforceCollaboratorLicense(currentUser, true);
                if (allowed) {
                    startCollaboratorLicenseMonitor(currentUser);
                    window.dispatchEvent(new CustomEvent('fci-auth-ready', { detail: currentUser }));
                }
            }
        });
    }

    window.FCILicenseService = {
        FIREBASE_CONFIG,
        FIREBASE_ADMIN_UID,
        LICENSE_COLLECTION,
        DEFAULT_COLLAB_ACTIVE,
        BLOCKED_ACCOUNT_MESSAGE,
        SERVICE_UNAVAILABLE_MESSAGE,
        toLicenseDocId,
        getManagedAccounts,
        checkAccountLicense,
        getFirebaseAdminSession,
        clearFirebaseAdminSession,
        getSavedFirebaseAdminEmail,
        signInFirebaseAdmin,
        fetchAllManagedLicenses,
        setAccountLicense,
        initializeMissingLicenses,
        setAllManagedLicenses,
        verifyActiveSessionNow: () => enforceCollaboratorLicense(getCurrentUser(), false)
    };

    window.FCIAuth = {
        getCurrentUser,
        getSpace,
        login,
        loginAsync,
        logout,
        consumeAccessDeniedNotice,
        isSiege: (u) => isSiegeUser(u),
        isAdmin: (u) => isAdmin(u),
        isDirecteur: (u) => isDirecteur(u),
        isChefService: (u) => isChefService(u),
        isControleur: (u) => isControleur(u),
        isRecordHiddenForUser,
        isRecordFromSiege,
        canAccessRecord,
        canAccessPlanification,
        filterVisibleRecords,
        filterDatabase,
        tagRecordWithSpace,
        normaliserRegion,
        getControllersByRegion,
        getAllControllers,
        getAllAssignableUsers,
        getSiegeUsers,
        getChefsDeService,
        getManagedAccounts,
        getAllUsersCount: () => FCI_USERS.length
    };
})();
