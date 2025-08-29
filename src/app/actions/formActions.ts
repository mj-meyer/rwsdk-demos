"use server";

export async function handleFormSubmission(formData: FormData) {
  const action = formData.get("action");
  const tag = formData.get("tag");

  if (action === "add_tag" && tag) {
    return {
      message: `Tag "${tag}" has been added to the todo item`,
      timestamp: new Date().toISOString(),
    };
  }

  return {
    message: `Server action completed`,
    timestamp: new Date().toISOString(),
  };
}

