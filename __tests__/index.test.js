describe(' Test for index class', () => {
  test('test expected values to be equal', () => {
    const departureAerodrome = 'LHR';
    const arrivalAerodrome = 'JFK';
    const departureTime = '2025-09-05T14:00:00Z';
    const arrivalTime = '2025-09-05T10:00:00Z';
    expect(departureAerodrome).toBe('LHR');
    expect(arrivalAerodrome).toBe('JFK');
    expect(departureTime).toBe('2025-09-05T14:00:00Z');
    expect(arrivalTime).toBe('2025-09-05T10:00:00Z');
  });
});
