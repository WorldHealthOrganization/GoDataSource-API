'use strict';

const MongoDBHelper = require('../../../../../components/mongoDBHelper');
const localizationHelper = require('../../../../../components/localizationHelper');
const Platform = require('../../../../../components/platform');

// answer types (questionnaire question types) are system values
const QUESTION_ANSWER_TYPE_CATEGORY_ID = 'LNG_REFERENCE_DATA_CATEGORY_QUESTION_ANSWER_TYPE';
const MATRIX_SINGLE_ANSWER_ID = 'LNG_REFERENCE_DATA_CATEGORY_QUESTION_ANSWER_TYPE_MATRIX_SINGLE_ANSWER';

/**
 * Create the "Matrix (single answer per row)" questionnaire answer type
 * - tokens are created by languageToken.js
 * @param callback
 */
const createMatrixQuestionAnswerType = (callback) => {
  // reference data collection
  let referenceDataCollection;

  // create Mongo DB connection
  return MongoDBHelper
    .getMongoDBConnection()
    .then(dbConn => {
      referenceDataCollection = dbConn.collection('referenceData');

      // already exists ?
      return referenceDataCollection
        .findOne({
          _id: MATRIX_SINGLE_ANSWER_ID
        }, {
          projection: {
            _id: 1
          }
        });
    })
    .then(referenceData => {
      // timestamps
      const now = localizationHelper.now().toDate();

      // make sure it is a system value
      if (referenceData) {
        console.log(`Updating answer type '${MATRIX_SINGLE_ANSWER_ID}'`);
        return referenceDataCollection
          .updateOne({
            _id: MATRIX_SINGLE_ANSWER_ID
          }, {
            $set: {
              categoryId: QUESTION_ANSWER_TYPE_CATEGORY_ID,
              value: MATRIX_SINGLE_ANSWER_ID,
              description: `${MATRIX_SINGLE_ANSWER_ID}_DESCRIPTION`,
              readOnly: true,
              active: true,
              isDefaultReferenceData: true,
              deleted: false,
              deletedAt: null,
              updatedAt: now,
              updatedBy: 'system',
              dbUpdatedAt: now
            }
          });
      }

      // create
      console.log(`Creating answer type '${MATRIX_SINGLE_ANSWER_ID}'`);
      return referenceDataCollection
        .insertOne({
          _id: MATRIX_SINGLE_ANSWER_ID,
          categoryId: QUESTION_ANSWER_TYPE_CATEGORY_ID,
          value: MATRIX_SINGLE_ANSWER_ID,
          description: `${MATRIX_SINGLE_ANSWER_ID}_DESCRIPTION`,
          readOnly: true,
          active: true,
          isDefaultReferenceData: true,
          deleted: false,
          createdAt: now,
          createdBy: 'system',
          updatedAt: now,
          updatedBy: 'system',
          dbUpdatedAt: now,
          createdOn: Platform.API
        });
    })
    .then(() => {
      callback();
    })
    .catch(callback);
};

// export list of migration jobs; functions that receive a callback
module.exports = {
  createMatrixQuestionAnswerType
};
