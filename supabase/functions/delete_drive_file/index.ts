// Follow this setup guide to integrate the Deno language server with your editor:
// https://deno.land/manual/getting_started/setup_your_environment
// This enables autocomplete, go to definition, etc.
//vhcfIIdXyUxpUCjH
// Setup type definitions for built-in Supabase Runtime APIs
import "jsr:@supabase/functions-js/edge-runtime.d.ts"
import { drive_v3, google } from "npm:googleapis";

const deleteFile = async (fileId: string) => {
  console.log(fileId)
  const auth = new google.auth.OAuth2(
      Deno.env.get("GOOGLE_CLIENT_ID"),
      Deno.env.get("GOOGLE_CLIENT_SECRET"),
      Deno.env.get("GOOGLE_REDIRECT_URI") ?? "http://127.0.0.1:8000"
  );
  
  auth.setCredentials({ refresh_token: Deno.env.get("GOOGLE_REFRESH_TOKEN") })
  const driveService = google.drive({ version: "v3", auth });
  try {
      const results = await driveService.files.delete(
          { fileId: fileId }
      )
      console.log(results)
      return { fileId: fileId, message: 'success' }
  } catch (err) {
      console.log(err)
      return { fileId: fileId, message: 'error' }
  }
}
Deno.serve(async (req : Request) => {
  console.log("Hello from Functions!",)

  const payload = await req.json()
  console.log("delete_drive_file",payload)
  if(payload.table === "case")
    {
      const results = await deleteFile(payload.old_record.gdrive_folder_id)
      console.log("delete_drive_file",results)
      return new Response(
        JSON.stringify(results),
        { headers: { "Content-Type": "application/json" } },
      )
  }
  if(payload.table === "cases_drive_files")
    {
      const results = await deleteFile(payload.old_record.id)
      console.log("delete_drive_file",results)
      return new Response(
        JSON.stringify(results),
        { headers: { "Content-Type": "application/json" } },
      )
  }
})

/* To invoke locally:

  1. Run `supabase start` (see: https://supabase.com/docs/reference/cli/supabase-start)
  2. Make an HTTP request:

  curl -i --location --request POST 'http://127.0.0.1:54321/functions/v1/delete_drive_file' \
    --header 'Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZS1kZW1vIiwicm9sZSI6ImFub24iLCJleHAiOjE5ODM4MTI5OTZ9.CRXP1A7WOeoJeXxjNni43kdQwgnWNReilDMblYTn_I0' \
    --header 'Content-Type: application/json' \
    --data '{"name":"Functions"}'

*/
