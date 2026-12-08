import enUS from '../en_US';
import trTR from '../tr_TR';

describe('tr_TR locale completeness', () => {
  it('contains every top-level section defined in en_US', () => {
    for (const key of Object.keys(enUS)) {
      expect(trTR[key]).toBeDefined();
    }
  });

  it('includes translated Table, Tour, and QRCode entries', () => {
    expect(trTR.Table.filterCheckall).toBeTruthy();
    expect(trTR.Table.filterSearchPlaceholder).toBeTruthy();
    expect(trTR.Table.emptyText).toBeTruthy();
    expect(trTR.Table.selectNone).toBeTruthy();

    expect(trTR.Tour).toEqual({
      Next: expect.any(String),
      Previous: expect.any(String),
      Finish: expect.any(String),
    });

    expect(trTR.QRCode).toEqual({
      expired: expect.any(String),
      refresh: expect.any(String),
      scanned: expect.any(String),
    });
  });
});
