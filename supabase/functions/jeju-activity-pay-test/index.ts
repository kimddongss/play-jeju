import {endpoint} from './handler.ts'
{
 const env=(name:string)=>Deno.env.get(name)||'';
 Deno.serve(endpoint({db:env('SUPABASE_URL'),service:env('SUPABASE_SERVICE_ROLE_KEY'),
  client:env('PJ_TOSS_TEST_CLIENT_KEY'),secret:env('PJ_TOSS_TEST_SECRET_KEY')}))
}
