// returns an error message string, or "" if everything is fine
export const validateComplaint = (form) => {
  if (!form.employee_name.trim()) return "Employee name is required";
  if (form.employee_name.trim().length < 3)
    return "Employee name must be at least 3 characters";

  if (!form.employee_id.trim()) return "Employee ID is required";

  if (!form.email.trim()) return "Email is required";
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailPattern.test(form.email.trim()))
    return "Enter a valid email address";

  if (!form.department) return "Please select a department";
  if (!form.category) return "Please select a complaint category";

  if (!form.subject.trim()) return "Subject is required";
  if (form.subject.trim().length < 5)
    return "Subject must be at least 5 characters";

  if (!form.description.trim()) return "Description is required";
  if (form.description.trim().length < 10)
    return "Description must be at least 10 characters";

  if (!form.priority) return "Please select a priority";

  return "";
};
