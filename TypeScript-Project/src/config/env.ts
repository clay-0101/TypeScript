import 'dotenv/config'


function requireEnv(variableName : string) :string | never {
    if(!process.env[variableName]){
        throw new Error(`Environment variable ${variableName} is required`)
    }

    return process.env[variableName]
}