import 'dotenv/config'
import connectPgSimple from 'connect-pg-simple'
import pg from 'pg'
import session from 'express-session'
import { createApp } from './app.js'
import { initializeDatabase } from './db.js'

const {Pool}=pg
const PgSessionStore=connectPgSimple(session)

async function start(){
  const databaseUrl=process.env.DATABASE_URL
  if(!databaseUrl)throw new Error('DATABASE_URL must be configured.')
  if(!process.env.SESSION_SECRET)throw new Error('SESSION_SECRET must be configured.')

  const pool=new Pool({
    connectionString:databaseUrl,
    max:10,
    ssl:process.env.DATABASE_SSL==='true'?{rejectUnauthorized:false}:undefined,
  })
  pool.on('error',error=>console.error('Unexpected PostgreSQL pool error:',error))

  try{
    await initializeDatabase(pool)
    const sessionStore=new PgSessionStore({
      pool,
      tableName:'travelgo_sessions',
      createTableIfMissing:true,
      pruneSessionInterval:15,
    })
    const app=createApp({pool,sessionStore})
    const server=app.listen(Number(process.env.PORT)||3001,()=>{
      console.log(`TravelGo server listening on port ${Number(process.env.PORT)||3001}`)
    })

    const shutdown=()=>{
      server.close(async error=>{
        if(error)console.error('Server shutdown error:',error)
        await pool.end()
        process.exitCode=error?1:0
      })
    }
    process.on('SIGINT',shutdown)
    process.on('SIGTERM',shutdown)
  }catch(error){
    await pool.end()
    throw error
  }
}

start().catch(error=>{
  console.error('TravelGo startup failed:',error)
  process.exitCode=1
})
