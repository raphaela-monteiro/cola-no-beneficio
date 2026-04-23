const { GoogleAuth } = require('google-auth-library');
const { google } = require('googleapis');

const SPREADSHEET_ID = '15n3RblnGqo9r-MQQBDw5I0Z_AfOXClP_ba8CsNDdNc0';
const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD || 'investplay2024';

const credentials = {
  type: "service_account",
  project_id: "rising-apricot-477418-m2",
  private_key_id: "e1defaa734cbff2d52b5535877d122eea14ab4c9",
  private_key: process.env.GOOGLE_PRIVATE_KEY
    ? process.env.GOOGLE_PRIVATE_KEY.replace(/\\n/g, '\n')
    : "-----BEGIN PRIVATE KEY-----\nMIIEvgIBADANBgkqhkiG9w0BAQEFAASCBKgwggSkAgEAAoIBAQDeLAhHQsqt2oox\nZpfp0tFZ6orweUp2bR/zqUCEK8VzPKdADRbJ4oqH2bdoAHUN1qHVaqstZ6RjBp3F\natkWIpx28IPiCN8zjR4A79ZuzjfOKF9XSvRArPv6PhowC1NK0T3OJsgHMx/hODlF\nonCcEbG04p4oY+K8XqZfbIrUEUUgUHkLAjg4Ad4+zmbXu+cbxD2xTABsiT7arSpp\nZkN0TiaVqQDI18frAIDSo/6vLB/cCizxGP3UmRVgiXYZT1ZLmnSPdRen8s0F0bKb\nMORV5sfZvHBJvoITu+Sin1qegsMkR6P83+4KOEXveurOty5CE0Y7P1H8DiSgzqHm\nIZbv1U6RAgMBAAECggEADp3OLzhnssEtiLGuzauyKW/Sxp6HYmJfhCpFNYZweqcp\nrn8UWe47hIbmsalS1uw6wJpzh7/8nD8zlgKN8agPq/HuDnepWrzhlaVk8blDcDhO\n8KR2JhZU8lIWBJJaLBJQz9IHvhS3XjVsUlzgR7d3F4Ccb+lr+04tNLRXyQflCL3j\nM+wANfD1+5UyR1epxMhtZYMWnJ1RMLyzGz/LGP5CpIXKbSlmkLxSZV9PZkq5t+kW\nujET15nI6W3MgebCpNxhkQB0GCa450S1z7lyhAgbDQXJglyBBAvbiF0ReVW7l3Ut\n4fiqbHDZztknl0ETkeNUatxBeOKM7jKEEIE352EVOQKBgQD1qvzUTRVSHzSnGolz\nbxCG6zcIolONADKU9h/SUHQN5jeQAIJM/h5UBXh9zEEazT8nco/dfUByOtx+Fum0\n/jUx3jhXAluLxZlIGIDlLGSzSvg/m88AQuMnucshXOAgJ7CFtfiyP5hw8YrMKoAc\nKG/MPd8c7ZCLvXxfNTAvZFpZZwKBgQDnhBK62H7sIryfPa/5qzGySeODaMq8ofXt\nHTkxUy0Tjm3GM6t+pV4O90vB6dh4ccg6heLNyzhm6qmZnxIqE59Z4pag1WX7hZG5\nBosZUWUQnpTfX/CvHyVI+SIb8uduvMzCy5vaCuMZxAauBNx8ujSkNKxOTmZzuPXt\n3gPtyoyFRwKBgFXBW0JMqh2hkQKn68UkxvMh1nMoHtxAbme7Rr5moSxc6ZZV5yYz\nKqkPw9C95RgS/3GotvmNCFsXmvJU0z3/4tfGh4ov4371+hzFmPDmvzwq9l9V5ztj\nHeI3I+ZAgmgXErKKJAcs1ezPFDFSwKeTofr8ug5iCywMeAbQDULt1/APAoGBAIEE\nfxOVFpYtfYQYcnrmRlmfB6TxvxmEAHLVOEwemB4v30j2/nkjWtloQtWbpcDpV7YV\naqFYwOPJnh44IX1FViZXOa4DfkO+2ciMtvOzAmlSlpAs/Qn6h2K1Q6bjpMl3eXyM\nzxuhuZFgRoCvwNfZRQDFQciZtEqFJrgaY4IewFR9AoGBAO+z/LOnRYxClfaSSONE\n/0otShYPjWTb/nLvvE22Iqi9XXiYLtELoUnwwIdzV0c4bZhYhNFGfmokX0JsC5TK\n1+542yPUFsmv531jeWt+2RVEZ1EBBAg6qXWJDSiMoE92q1WKqp2cZ4gN9q3yTaNJ\nzmrb++/EX/pkqcfNHziqm6Jd\n-----END PRIVATE KEY-----\n",
  client_email: "cola-no-beneficio@rising-apricot-477418-m2.iam.gserviceaccount.com",
  client_id: "107399382566838576596",
  auth_uri: "https://accounts.google.com/o/oauth2/auth",
  token_uri: "https://oauth2.googleapis.com/token",
};

async function getSheetsClient() {
  const auth = new GoogleAuth({
    credentials,
    scopes: ['https://www.googleapis.com/auth/spreadsheets'],
  });
  const authClient = await auth.getClient();
  return google.sheets({ version: 'v4', auth: authClient });
}

async function findUserRow(sheets, email) {
  const res = await sheets.spreadsheets.values.get({
    spreadsheetId: SPREADSHEET_ID,
    range: 'usuarios!A:A',
  });
  const rows = res.data.values || [];
  for (let i = 1; i < rows.length; i++) {
    if (rows[i][0] === email) return i + 1;
  }
  return null;
}

async function getUserData(sheets, email) {
  const rowNum = await findUserRow(sheets, email);
  if (!rowNum) return null;
  const res = await sheets.spreadsheets.values.get({
    spreadsheetId: SPREADSHEET_ID,
    range: `usuarios!A${rowNum}:H${rowNum}`,
  });
  const row = res.data.values?.[0];
  if (!row) return null;
  return {
    email: row[0] || '',
    nome: row[1] || '',
    figurinha_1: row[2] === 'TRUE' || row[2] === 'true' || row[2] === true,
    figurinha_2: row[3] === 'TRUE' || row[3] === 'true' || row[3] === true,
    figurinha_3: row[4] === 'TRUE' || row[4] === 'true' || row[4] === true,
    bonus: parseInt(row[5] || '0'),
    total: parseInt(row[6] || '0'),
    data_conclusao: row[7] || '',
    rowNum,
  };
}

exports.handler = async (event) => {
  const headers = {
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Headers': 'Content-Type',
    'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
    'Content-Type': 'application/json',
  };

  if (event.httpMethod === 'OPTIONS') {
    return { statusCode: 200, headers, body: '' };
  }

  try {
    const sheets = await getSheetsClient();
    const body = event.body ? JSON.parse(event.body) : {};
    const { action } = body;

    // ===== LOGIN / REGISTER =====
    if (action === 'login') {
      const { email } = body;
      if (!email || !email.includes('@')) {
        return { statusCode: 400, headers, body: JSON.stringify({ error: 'Email inválido' }) };
      }

      let user = await getUserData(sheets, email);

      if (!user) {
        // Create new user
        await sheets.spreadsheets.values.append({
          spreadsheetId: SPREADSHEET_ID,
          range: 'usuarios!A:H',
          valueInputOption: 'RAW',
          requestBody: {
            values: [[email, email.split('@')[0], false, false, false, 0, 0, '']],
          },
        });
        user = { email, nome: email.split('@')[0], figurinha_1: false, figurinha_2: false, figurinha_3: false, bonus: 0, total: 0, data_conclusao: '' };
      }

      return { statusCode: 200, headers, body: JSON.stringify({ success: true, user }) };
    }

    // ===== COMPLETE CHALLENGE =====
    if (action === 'complete_challenge') {
      const { email, challenge } = body;
      let user = await getUserData(sheets, email);
      if (!user) return { statusCode: 404, headers, body: JSON.stringify({ error: 'Usuário não encontrado' }) };

      const col = challenge === 1 ? 'C' : challenge === 2 ? 'D' : 'E';
      await sheets.spreadsheets.values.update({
        spreadsheetId: SPREADSHEET_ID,
        range: `usuarios!${col}${user.rowNum}`,
        valueInputOption: 'RAW',
        requestBody: { values: [[true]] },
      });

      // Update total
      const fig1 = challenge === 1 ? true : user.figurinha_1;
      const fig2 = challenge === 2 ? true : user.figurinha_2;
      const fig3 = challenge === 3 ? true : user.figurinha_3;
      const total = [fig1, fig2, fig3].filter(Boolean).length + user.bonus;
      const dataConclusao = fig1 && fig2 && fig3 ? new Date().toLocaleDateString('pt-BR') : user.data_conclusao;

      await sheets.spreadsheets.values.update({
        spreadsheetId: SPREADSHEET_ID,
        range: `usuarios!G${user.rowNum}:H${user.rowNum}`,
        valueInputOption: 'RAW',
        requestBody: { values: [[total, dataConclusao]] },
      });

      return { statusCode: 200, headers, body: JSON.stringify({ success: true, total }) };
    }

    // ===== GET USER =====
    if (action === 'get_user') {
      const { email } = body;
      const user = await getUserData(sheets, email);
      if (!user) return { statusCode: 404, headers, body: JSON.stringify({ error: 'Não encontrado' }) };
      return { statusCode: 200, headers, body: JSON.stringify({ success: true, user }) };
    }

    // ===== ADMIN: GET ALL USERS =====
    if (action === 'admin_get_users') {
      const { password } = body;
      if (password !== ADMIN_PASSWORD) {
        return { statusCode: 401, headers, body: JSON.stringify({ error: 'Senha incorreta' }) };
      }
      const res = await sheets.spreadsheets.values.get({
        spreadsheetId: SPREADSHEET_ID,
        range: 'usuarios!A:H',
      });
      const rows = res.data.values || [];
      const users = rows.slice(1).map(row => ({
        email: row[0] || '',
        nome: row[1] || '',
        figurinha_1: row[2] === 'TRUE' || row[2] === 'true',
        figurinha_2: row[3] === 'TRUE' || row[3] === 'true',
        figurinha_3: row[4] === 'TRUE' || row[4] === 'true',
        bonus: parseInt(row[5] || '0'),
        total: parseInt(row[6] || '0'),
        data_conclusao: row[7] || '',
      }));
      return { statusCode: 200, headers, body: JSON.stringify({ success: true, users }) };
    }

    // ===== ADMIN: ADD BONUS =====
    if (action === 'admin_add_bonus') {
      const { password, email, bonus_amount, observacao } = body;
      if (password !== ADMIN_PASSWORD) {
        return { statusCode: 401, headers, body: JSON.stringify({ error: 'Senha incorreta' }) };
      }

      const user = await getUserData(sheets, email);
      if (!user) return { statusCode: 404, headers, body: JSON.stringify({ error: 'Usuário não encontrado' }) };

      const newBonus = user.bonus + parseInt(bonus_amount || 1);
      const newTotal = [user.figurinha_1, user.figurinha_2, user.figurinha_3].filter(Boolean).length + newBonus;

      await sheets.spreadsheets.values.update({
        spreadsheetId: SPREADSHEET_ID,
        range: `usuarios!F${user.rowNum}:G${user.rowNum}`,
        valueInputOption: 'RAW',
        requestBody: { values: [[newBonus, newTotal]] },
      });

      // Log
      await sheets.spreadsheets.values.append({
        spreadsheetId: SPREADSHEET_ID,
        range: 'admin_log!A:E',
        valueInputOption: 'RAW',
        requestBody: {
          values: [[
            new Date().toLocaleString('pt-BR'),
            'admin',
            email,
            `+${bonus_amount} figurinha(s) bônus`,
            observacao || '',
          ]],
        },
      });

      return { statusCode: 200, headers, body: JSON.stringify({ success: true, newBonus, newTotal }) };
    }

    return { statusCode: 400, headers, body: JSON.stringify({ error: 'Ação inválida' }) };

  } catch (err) {
    console.error(err);
    return { statusCode: 500, headers, body: JSON.stringify({ error: err.message }) };
  }
};
