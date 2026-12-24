
const DELAY_RANGE = { min: 400, max: 900 }

const ACCESS_TOKEN_TTL = 60 * 1000
const REFRESH_TOKEN_TTL = 7 * 24 * 60 * 60 * 1000

const TOKEN_SECRET = 'fake-secret-key'

const SEED_USERS = [
    {
        id: 'usr_seed_1',
        membershipNumber: '902902127737708988',
        status: 'active',
        createdAt: '2026-01-01T00:00:00.000Z',
        updatedAt: '2026-01-01T00:00:00.000Z',
        firstName: 'Nayan',
        lastName: 'Malviya',
        email: 'nayanmalviya75@gmail.com',
        password: 'Password@123',
        phone: {
            countryCode: '+91',
            number: '',
        },
        marketingPreferences: {
            emailUpdates: false,
            smsUpdates: false,
        },
        addresses: [
            {
                id: 'addr_1',
                name: 'Nayan Malviya',
                address: 'H. No. 4039/1-B, Bermindham, 482004',
                isDefault: true,
            },
        ],
        payoutDetails: {
            bank: {
                accountHolderName: '',
                sortCode: ['', '', ''],
                accountNumber: '',
                rollNumber: '',
            },
            paypalEmail: '',
        },
        savedCards: [],
        favourites: [],
        recentlyViewed: [],
        basket: [],
        orders: {
            purchases: [],
            sales: [],
        },
        alerts: [],
        messages: [],
    },
]


let memoryDb = null

function readDb() {
    try {
        const raw = localStorage.getItem('fake_db')

        if (raw) return JSON.parse(raw)

        const seeded = {
            users: structuredClone(SEED_USERS),
        }

        localStorage.setItem('fake_db', JSON.stringify(seeded))

        return seeded
    } catch {
        if (!memoryDb) {
            memoryDb = {
                users: structuredClone(SEED_USERS),
            }
        }

        return memoryDb
    }
}

function writeDb(db) {
    memoryDb = db

    try {
        localStorage.setItem('fake_db', JSON.stringify(db))
    } catch {
        // Continue with in-memory database
    }
}

export function resetFakeDb() {
    writeDb({
        users: structuredClone(SEED_USERS),
    })
}

// ---------- Error Responses ----------

const STATUS_TEXT = {
    400: 'Bad Request',
    401: 'Unauthorized',
    403: 'Forbidden',
    404: 'Not Found',
    409: 'Conflict',
    500: 'Internal Server Error',
}

function makeHttpError(status, message, { code, errors } = {}) {
    const body = {
        success: false,
        status,
        error: STATUS_TEXT[status] || 'Error',
        code: code || 'ERROR',
        message,
        ...(errors ? { errors } : {}),
        timestamp: new Date().toISOString(),
    }

    const error = new Error(message)

    error.response = {
        status,
        statusText: body.error,
        data: body,
    }

    return error
}

const validationError = (errors) =>
    makeHttpError(400, Object.values(errors)[0], {
        code: 'VALIDATION_ERROR',
        errors,
    })

// ---------- Token Generation ----------

const toB64 = (obj) =>
    btoa(JSON.stringify(obj))
        .replace(/\+/g, '-')
        .replace(/\//g, '_')
        .replace(/=+$/, '')

const fromB64 = (str) =>
    JSON.parse(atob(str.replace(/-/g, '+').replace(/_/g, '/')))

function sign(input) {
    const s = input + TOKEN_SECRET

    let h = 5381

    for (let i = 0; i < s.length; i++) {
        h = ((h * 33) ^ s.charCodeAt(i)) >>> 0
    }

    return h.toString(36)
}

function createToken(userId, type = 'access', ttl = ACCESS_TOKEN_TTL) {
    const now = Date.now()

    const header = toB64({
        alg: 'FAKE',
        typ: 'JWT',
    })

    const payload = toB64({
        sub: userId,
        type,
        iat: now,
        exp: now + ttl,
    })

    return `${header}.${payload}.${sign(`${header}.${payload}`)}`
}

function verifyToken(token, type = 'access') {
    const invalid = () =>
        makeHttpError(401, 'Invalid token', {
            code: 'INVALID_TOKEN',
        })

    const parts = String(token).split('.')

    if (parts.length !== 3) throw invalid()

    const [header, payloadStr, signature] = parts

    if (sign(`${header}.${payloadStr}`) !== signature) {
        throw invalid()
    }

    let payload

    try {
        payload = fromB64(payloadStr)
    } catch {
        throw invalid()
    }

    if (payload.type !== type) throw invalid()

    if (Date.now() > payload.exp) {
        throw makeHttpError(401, 'Token has expired', {
            code: 'TOKEN_EXPIRED',
        })
    }

    return payload
}


function authenticate(config = {}) {
    const header =
        config.headers?.Authorization ||
        config.headers?.authorization

    if (!header) {
        throw makeHttpError(401, 'Authorization header is missing', {
            code: 'TOKEN_MISSING',
        })
    }

    const [scheme, token] = String(header).split(' ')

    if (scheme !== 'Bearer' || !token) {
        throw makeHttpError(
            401,
            'Authorization header must be in the format: Bearer <token>',
            { code: 'INVALID_TOKEN' }
        )
    }

    const payload = verifyToken(token, 'access')

    const user = readDb().users.find(
        (u) => u.id === payload.sub
    )

    if (!user) {
        throw makeHttpError(401, 'User no longer exists', {
            code: 'INVALID_TOKEN',
        })
    }

    if (user.status !== 'active') {
        throw makeHttpError(403, 'Your account is not active', {
            code: 'ACCOUNT_INACTIVE',
        })
    }

    return user
}


const randomDelay = (min = DELAY_RANGE.min, max = DELAY_RANGE.max) =>
    Math.floor(Math.random() * (max - min + 1)) + min

const sleep = (ms, signal) =>
    new Promise((resolve, reject) => {
        if (signal?.aborted) {
            return reject(new DOMException('Request aborted', 'AbortError'))
        }

        const onAbort = () => {
            clearTimeout(timer)
            reject(new DOMException('Request aborted', 'AbortError'))
        }

        const timer = setTimeout(() => {
            signal?.removeEventListener('abort', onAbort)
            resolve()
        }, ms)

        signal?.addEventListener('abort', onAbort, { once: true })
    })

const jsonClone = (value) =>
    value === undefined ? undefined : JSON.parse(JSON.stringify(value))

const sanitize = ({ password, ...safeUser }) =>
    structuredClone(safeUser)

const normalizeEmail = (email) =>
    String(email || '').trim().toLowerCase()

const isValidEmail = (email) =>
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)

function validatePassword(password) {
    if (typeof password !== 'string' || password.length < 8) {
        return 'Password must be at least 8 characters'
    }

    if (
        !/[a-z]/.test(password) ||
        !/[A-Z]/.test(password) ||
        !/\d/.test(password)
    ) {
        return 'Password must include uppercase, lowercase and a number'
    }

    return null
}

function generateMembershipNumber() {
    let num = ''

    for (let i = 0; i < 18; i++) {
        num += Math.floor(Math.random() * 10)
    }

    return num
}

function buildSession(user) {
    return {
        id: user.id,
        status: 200,
        message : 'Login Successfull',
        accessToken: createToken(user.id, 'access', ACCESS_TOKEN_TTL),
        refreshToken: createToken(user.id, 'refresh', REFRESH_TOKEN_TTL),
    }
}


async function fakeRequest(handler, { signal, delay } = {}) {
    await sleep(delay ?? randomDelay(), signal)

    try {
        const { status = 200, data } = await handler()

        return {
            data: jsonClone(data),
            status,
            headers: new Headers({
                'content-type': 'application/json',
            }),
        }
    } catch (error) {
        if (error.response) throw error

        console.error('[fakeAuthApi] Unexpected error:', error)

        throw makeHttpError(500, 'Something went wrong on the server', {
            code: 'INTERNAL_ERROR',
        })
    }
}


export const fakeAuthApi = {

    login: (body, config = {}) =>
        fakeRequest(() => {
            const { email, password } = jsonClone(body) || {}

            const errors = {}

            if (!email) errors.email = 'Email is required'
            if (!password) errors.password = 'Password is required'

            if (Object.keys(errors).length) {
                throw validationError(errors)
            }

            const user = readDb().users.find(
                (u) => u.email === normalizeEmail(email)
            )

            if (!user || user.password !== password) {
                throw makeHttpError(400, 'Invalid email or password', {
                    code: 'INVALID_CREDENTIALS',
                })
            }

            if (user.status !== 'active') {
                throw makeHttpError(403, 'Your account is not active', {
                    code: 'ACCOUNT_INACTIVE',
                })
            }

            return {
                data: buildSession(user),
            }
        }, config).then((r) => r.data),

    signup: (body, config = {}) =>
        fakeRequest(() => {
            console.log(body)
            const {
                firstName,
                lastName,
                email,
                password,
                phone,
                marketingPreferences,
            } = jsonClone(body) || {}

            const errors = {}

            if (!firstName?.trim()) {
                errors.firstName = 'First name is required'
            }

            if (!lastName?.trim()) {
                errors.lastName = 'Last name is required'
            }

            if (!email) {
                errors.email = 'Email is required'
            } else if (!isValidEmail(normalizeEmail(email))) {
                errors.email = 'Please enter a valid email address'
            }

            const passwordError = validatePassword(password)

            if (passwordError) {
                errors.password = passwordError
            }

            if (Object.keys(errors).length) {
                throw validationError(errors)
            }

            const db = readDb()
            const cleanEmail = normalizeEmail(email)

            if (db.users.some((u) => u.email === cleanEmail)) {
                throw makeHttpError(
                    409,
                    'An account with this email already exists',
                    {
                        code: 'EMAIL_ALREADY_EXISTS',
                        errors: {
                            email: 'An account with this email already exists',
                        },
                    }
                )
            }

            const now = new Date().toISOString()

            const newUser = {
                id: `usr_${Date.now().toString(36)}${Math.random().toString(36).slice(2, 6)}`,
                membershipNumber: generateMembershipNumber(),
                status: 'active',
                createdAt: now,
                updatedAt: now,
                firstName: firstName.trim(),
                lastName: lastName.trim(),
                email: cleanEmail,
                password,
                phone: {
                    countryCode: phone?.countryCode || '+91',
                    number: phone?.number || '',
                },
                marketingPreferences: {
                    emailUpdates: !!marketingPreferences?.emailUpdates,
                    smsUpdates: !!marketingPreferences?.smsUpdates,
                },
                addresses: [],
                payoutDetails: {
                    bank: {
                        accountHolderName: '',
                        sortCode: ['', '', ''],
                        accountNumber: '',
                        rollNumber: '',
                    },
                    paypalEmail: '',
                },
                savedCards: [],
                favourites: [],
                recentlyViewed: [],
                basket: [],
                orders: {
                    purchases: [],
                    sales: [],
                },
                alerts: [],
                messages: [],
            }

            db.users.push(newUser)

            writeDb(db)

            return {
                status: 201,
                data: buildSession(newUser),
            }
        }, config).then((r) => r.data),

    me: (config = {}) =>
        fakeRequest(() => {
            const user = authenticate(config)

            return {
                data: sanitize(user),
            }
        }, config).then((r) => r.data),
}
