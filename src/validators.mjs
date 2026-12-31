const MAX_NAME_LEN = 120;
const MAX_DEPT_LEN = 80;
const USERNAME_RE = /^[a-z0-9._@-]{3,60}$/;

export function validateCandidatePayload(body) {
  const errors = {};
  if (!body || typeof body !== 'object') {
    return { ok: false, errors: { _form: 'Dữ liệu gửi lên không hợp lệ.' } };
  }

  const candidateId = body.candidateId ? String(body.candidateId).trim() : null;
  const rawName = String(body.fullName ?? '').trim();
  const rawDept = String(body.department ?? '').trim();

  if (rawName && (rawName.length < 2 || rawName.length > MAX_NAME_LEN)) {
    errors.fullName = 'Họ tên phải từ 2 đến 120 ký tự.';
  }
  if (rawDept.length > MAX_DEPT_LEN) {
    errors.department = 'Tên bộ phận / đơn vị tối đa 80 ký tự.';
  }

  if (Object.keys(errors).length > 0) {
    return { ok: false, errors };
  }

  const fullName = rawName || 'Thí sinh Nội bộ';
  const department = rawDept || 'Nội bộ';

  return {
    ok: true,
    data: {
      candidateId,
      fullName,
      department,
      eligibilityTier: 'CWI',
      eligibilityReason: 'Sẵn sàng tham gia kiểm tra các chương trình chứng chỉ kỹ thuật.'
    }
  };
}

export function validateLoginPayload(body) {
  const errors = {};
  if (!body || typeof body !== 'object') {
    return { ok: false, errors: { _form: 'Dữ liệu đăng nhập không hợp lệ.' } };
  }

  const username = String(body.username ?? '').trim().toLowerCase();
  const password = String(body.password ?? '');

  if (!USERNAME_RE.test(username)) {
    errors.username = 'Tên đăng nhập / email từ 3–60 ký tự (chữ thường, số, ., _, @, -).';
  }
  if (password.length < 4 || password.length > 120) {
    errors.password = 'Mật khẩu phải từ 4 ký tự trở lên.';
  }

  if (Object.keys(errors).length > 0) {
    return { ok: false, errors };
  }
  return { ok: true, data: { username, password } };
}

export function validateRegisterAccountPayload(body) {
  const base = validateLoginPayload(body);
  const errors = base.ok ? {} : { ...base.errors };

  const fullName = String(body?.fullName ?? '').trim();
  const department = String(body?.department ?? '').trim() || 'QA/QC Welding';

  if (fullName.length < 2 || fullName.length > MAX_NAME_LEN) {
    errors.fullName = 'Họ và tên phải từ 2 đến 120 ký tự.';
  }
  if (department.length > MAX_DEPT_LEN) {
    errors.department = 'Bộ phận / Đơn vị tối đa 80 ký tự.';
  }

  if (Object.keys(errors).length > 0) {
    return { ok: false, errors };
  }

  return {
    ok: true,
    data: {
      ...base.data,
      fullName,
      department
    }
  };
}
