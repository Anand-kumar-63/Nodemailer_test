import { sendHtmlMail } from './email.js';
import { RECRUITMENT_TEMPLATE } from './emailTemplates.js';

const emailAddress = 'anand@gmail.com';
const emailSubject = 'MLSA Recruitment';

sendHtmlMail(emailAddress, emailSubject, RECRUITMENT_TEMPLATE);
