import { test, expect } from '../../fixtures/testFixtures';
import { generateEmployeeData } from '../../utils/randomData';

test.describe('PIM - Add Employee', () => {
  test('add new employee and verify creation', async ({ pimPage }) => {
    const employeeData = generateEmployeeData();
    // OrangeHRM displays firstName + employeeId in the personal details header
    const displayedName = `${employeeData.firstName} ${employeeData.employeeId}`;

    await pimPage.gotoAddEmployee();
    await pimPage.addEmployee(
      employeeData.firstName,
      employeeData.middleName,
      employeeData.lastName,
      employeeData.employeeId
    );

    await pimPage.verifyEmployeeCreated(displayedName);
  });
});