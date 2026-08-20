"use server";

export async function logRegistrationProps(name: string, teamName: string) {
  console.log("====================================");
  console.log(" NEW PARTICIPANT REGISTERED ");
  console.log(` Name: ${name}`);
  console.log(` Team: ${teamName}`);
  console.log(` Time: ${new Date().toLocaleString()}`);
  console.log("====================================");

  return { success: true };
}
