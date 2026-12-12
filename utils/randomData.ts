export function generateEmployeeData(): {
  firstName: string;
  middleName: string;
  lastName: string;
  employeeId: string;
} {
  const timestamp = Date.now().toString().slice(-6);
  const randomSuffix = Math.random().toString(36).substring(2, 6).toUpperCase();

  return {
    firstName: `John${timestamp}`,
    middleName: `M${randomSuffix}`,
    lastName: `Doe${timestamp}`,
    employeeId: timestamp.slice(-4),
  };
}