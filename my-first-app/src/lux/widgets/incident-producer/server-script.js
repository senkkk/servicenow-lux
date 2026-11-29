/* global GlideRecordSecure */

export default function server(data, _options, input) {
  if (!input || input.action !== 'createIncident') return;

  var shortDescription = String(input.shortDescription || '').trim();
  var description = String(input.description || '').trim();

  if (!shortDescription) {
    data.isError = true;
    data.errorMessage = gs.getMessage('A short description is required.');
    return;
  }

  if (shortDescription.length > 160 || description.length > 4000) {
    data.isError = true;
    data.errorMessage = gs.getMessage('One or more fields exceed the allowed length.');
    return;
  }

  try {
    var incident = new GlideRecordSecure('incident');
    if (!incident.canCreate()) {
      data.isError = true;
      data.errorMessage = gs.getMessage(
        'You do not have permission to create incidents.'
      );
      return;
    }

    incident.initialize();
    incident.setValue('short_description', shortDescription);
    incident.setValue('description', description);
    incident.setValue('caller_id', gs.getUserID());

    var sysId = incident.insert();
    if (!sysId) {
      data.isError = true;
      data.errorMessage = gs.getMessage(
        'The incident could not be created. Check required fields and access.'
      );
      return;
    }

    data.created = true;
    data.sysId = sysId;
    data.number = incident.getValue('number') || sysId;
  } catch (error) {
    gs.error('Incident Producer createIncident failed: ' + error.message);
    data.isError = true;
    data.errorMessage = gs.getMessage(
      'Unable to create the incident. Try again or contact your administrator.'
    );
  }
}
